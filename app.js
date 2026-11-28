(() => {
  "use strict";
  const STORAGE_KEY = "ptu-smart-cgpa-v1";
  const GRADE_SCALE = [
    { grade: "O", point: 10, description: "Outstanding" },
    { grade: "A+", point: 9, description: "Excellent" },
    { grade: "A", point: 8, description: "Very Good" },
    { grade: "B+", point: 7, description: "Good" },
    { grade: "B", point: 6, description: "Above Average" },
    { grade: "C", point: 5, description: "Average" },
    { grade: "P", point: 4, description: "Pass" },
    { grade: "F", point: 0, description: "Fail" },
    { grade: "NG", point: null, description: "Not graded yet" }
  ];
  const $ = (id) => document.getElementById(id);
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`);
  const defaultState = () => ({
    semesters: [{ id: uid(), name: "Semester 1", subjects: [] }],
    library: [],
    selectedSemesterId: null
  });
  let state = loadState();
  let editingSubjectId = null;
  let editingLibraryId = null;
  let toastTimer;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed.semesters) || !Array.isArray(parsed.library)) return defaultState();
      parsed.semesters = parsed.semesters.map((s, i) => ({
        id: String(s.id || uid()), name: String(s.name || `Semester ${i + 1}`),
        subjects: Array.isArray(s.subjects) ? s.subjects.map(normaliseSubject) : []
      }));
      if (!parsed.semesters.length) parsed.semesters = defaultState().semesters;
      parsed.library = parsed.library.map(normaliseSubject);
      return parsed;
    } catch { return defaultState(); }
  }
  function normaliseSubject(s) {
    return { id: String(s.id || uid()), name: String(s.name || "Untitled subject"),
      code: String(s.code || ""), credits: validCredits(s.credits) ? Number(s.credits) : 3,
      grade: GRADE_SCALE.some(g => g.grade === s.grade) ? s.grade : "NG" };
  }
  function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
  function validCredits(value) { return Number.isFinite(Number(value)) && Number(value) > 0 && Number(value) <= 30; }
  function gradePoint(grade) { return GRADE_SCALE.find(g => g.grade === grade)?.point ?? null; }
  function selectedSemester() {
    return state.semesters.find(s => s.id === state.selectedSemesterId) || state.semesters[0];
  }
  function calc(subjects) {
    let credits = 0, weighted = 0, graded = 0;
    subjects.forEach(s => {
      const point = gradePoint(s.grade);
      if (point !== null && validCredits(s.credits)) {
        credits += Number(s.credits); weighted += Number(s.credits) * point; graded++;
      }
    });
    return { credits, weighted, gpa: credits ? weighted / credits : 0, graded };
  }
  function allStats() {
    const total = state.semesters.reduce((acc, s) => {
      const c = calc(s.subjects); acc.credits += c.credits; acc.weighted += c.weighted;
      acc.subjects += s.subjects.length; if (c.credits) { acc.semesters++; acc.sgpas.push(c.gpa); }
      return acc;
    }, { credits: 0, weighted: 0, subjects: 0, semesters: 0, sgpas: [] });
    return { ...total, cgpa: total.credits ? total.weighted / total.credits : 0,
      avg: total.sgpas.length ? total.sgpas.reduce((a,b)=>a+b,0)/total.sgpas.length : 0 };
  }
  function fmt(n) { return Number(n).toFixed(2); }
  function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c])); }
  function showToast(message) {
    $("toast").textContent = message; $("toast").classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => $("toast").classList.remove("show"), 2400);
  }
  function render() {
    if (!state.selectedSemesterId || !state.semesters.some(s => s.id === state.selectedSemesterId))
      state.selectedSemesterId = state.semesters[0].id;
    save(); renderSemesterSelect(); renderRows(); renderStats(); renderHistory(); renderLibrary();
  }
  function renderSemesterSelect() {
    $("semesterSelect").innerHTML = state.semesters.map(s => `<option value="${esc(s.id)}" ${s.id === state.selectedSemesterId ? "selected" : ""}>${esc(s.name)}</option>`).join("");
  }
  function renderRows() {
    const semester = selectedSemester();
    const tbody = $("subjectRows");
    tbody.innerHTML = semester.subjects.map(s => {
      const p = gradePoint(s.grade);
      return `<tr data-id="${esc(s.id)}">
        <td><input class="subject-name" aria-label="Subject name" value="${esc(s.name)}" maxlength="90"></td>
        <td><input class="code-input" aria-label="Subject code" value="${esc(s.code)}" maxlength="30" placeholder="—"></td>
        <td><input class="credit-input" aria-label="Credits" type="number" min="0.5" max="30" step="0.5" value="${s.credits}"></td>
        <td><select class="grade-select" aria-label="Grade">${GRADE_SCALE.map(g=>`<option value="${g.grade}" ${s.grade===g.grade?"selected":""}>${g.grade}</option>`).join("")}</select></td>
        <td class="points-cell">${p === null ? "—" : p.toFixed(1)}</td>
        <td><button class="remove-row" title="Remove subject" aria-label="Remove ${esc(s.name)}">×</button></td>
      </tr>`;
    }).join("");
    $("emptySubjects").style.display = semester.subjects.length ? "none" : "block";
    $("semesterSubjectLabel").textContent = `${semester.subjects.length} subject${semester.subjects.length === 1 ? "" : "s"}`;
    $("semesterSubjects").textContent = semester.subjects.length;
    const c = calc(semester.subjects);
    $("semesterGpa").textContent = fmt(c.gpa);
    $("semesterCredits").textContent = fmt(c.credits).replace(/\.00$/, "");
    $("gradePoints").textContent = fmt(c.weighted);
    $("gpaCircle").style.background = `conic-gradient(#6278f1 ${Math.min(c.gpa/10*360,360)}deg,#e9edfb 0deg)`;
  }
  function renderStats() {
    const s = allStats();
    $("overallCgpa").textContent = fmt(s.cgpa);
    $("completedCredits").textContent = `${fmt(s.credits).replace(/\.00$/,"")} credits completed`;
    $("semesterCount").textContent = s.semesters;
    $("subjectCount").textContent = s.subjects;
    $("averageSgpa").textContent = fmt(s.avg);
  }
  function renderHistory() {
    $("semesterHistory").innerHTML = state.semesters.map(s => {
      const c = calc(s.subjects), width = Math.min(c.gpa/10*100,100);
      return `<div class="history-item"><div><span>${esc(s.name)}</span><span>${fmt(c.credits)} credits</span></div><b>${fmt(c.gpa)}</b><div class="mini-track"><span style="width:${width}%"></span></div></div>`;
    }).join("");
  }
  function renderLibrary() {
    $("libraryCount").textContent = `${state.library.length} subjects`;
    $("emptyLibrary").style.display = state.library.length ? "none" : "block";
    $("libraryList").innerHTML = state.library.map(s => `<div class="library-row"><div class="library-icon">▤</div><div class="library-info"><b>${esc(s.name)}</b><small>${esc(s.code || "No code")} · ${s.credits} credits · Default grade: ${s.grade}</small></div><div class="library-actions"><button class="text-button" data-library-edit="${esc(s.id)}">Edit</button><button class="text-button danger-text" data-library-delete="${esc(s.id)}">Delete</button><button class="text-button" data-library-add="${esc(s.id)}">＋ Add</button></div></div>`).join("");
  }
  function openModal(subject = null, library = false) {
    editingSubjectId = library ? null : subject?.id || null;
    editingLibraryId = library ? subject?.id || null : null;
    $("modalTitle").textContent = subject ? "Edit subject" : "Add subject";
    $("modalEyebrow").textContent = library ? "SUBJECT LIBRARY" : "SEMESTER DETAILS";
    $("subjectName").value = subject?.name || "";
    $("subjectCode").value = subject?.code || "";
    $("subjectCredits").value = subject?.credits ?? 3;
    $("subjectGrade").innerHTML = GRADE_SCALE.map(g=>`<option value="${g.grade}">${g.grade}${g.point===null?"":` · ${g.point} pts`}</option>`).join("");
    $("subjectGrade").value = subject?.grade || "NG";
    $("modalBackdrop").hidden = false; $("subjectName").focus();
  }
  function closeModal() { $("modalBackdrop").hidden = true; editingSubjectId = null; editingLibraryId = null; }
  function addSemester() {
    const n = state.semesters.length + 1;
    const name = prompt("Enter semester name:", `Semester ${n}`);
    if (name === null) return;
    if (!name.trim()) return showToast("Please enter a semester name.");
    const s = { id: uid(), name: name.trim().slice(0,50), subjects: [] };
    state.semesters.push(s); state.selectedSemesterId = s.id; render(); showToast("Semester added.");
  }
  function addSubjectToSemester(subject = null) {
    const s = selectedSemester();
    s.subjects.push(subject ? { ...subject, id: uid() } : { id: uid(), name: "", code: "", credits: 3, grade: "NG" });
    render(); if (!subject) openModal(s.subjects[s.subjects.length - 1]);
  }
  $("subjectRows").addEventListener("change", e => {
    const tr = e.target.closest("tr"); if (!tr) return;
    const s = selectedSemester().subjects.find(x => x.id === tr.dataset.id); if (!s) return;
    if (e.target.classList.contains("subject-name")) s.name = e.target.value.trim() || "Untitled subject";
    if (e.target.classList.contains("code-input")) s.code = e.target.value.trim();
    if (e.target.classList.contains("credit-input")) {
      if (!validCredits(e.target.value)) { e.target.value = s.credits; showToast("Credits must be between 0.5 and 30."); return; }
      s.credits = Number(e.target.value);
    }
    if (e.target.classList.contains("grade-select")) s.grade = e.target.value;
    render();
  });
  $("subjectRows").addEventListener("click", e => {
    const btn = e.target.closest(".remove-row"); if (!btn) return;
    const id = btn.closest("tr").dataset.id;
    selectedSemester().subjects = selectedSemester().subjects.filter(s => s.id !== id);
    render(); showToast("Subject removed.");
  });
  $("subjectForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("subjectName").value.trim(), credits = Number($("subjectCredits").value);
    if (!name || !validCredits(credits)) return showToast("Enter a name and valid credits (0.5–30).");
    const values = { name, code: $("subjectCode").value.trim(), credits, grade: $("subjectGrade").value };
    if (editingLibraryId) Object.assign(state.library.find(s=>s.id===editingLibraryId), values);
    else if (editingSubjectId) Object.assign(selectedSemester().subjects.find(s=>s.id===editingSubjectId), values);
    else if ($("modalEyebrow").textContent === "SUBJECT LIBRARY") state.library.push({id:uid(),...values});
    else selectedSemester().subjects.push({id:uid(),...values});
    closeModal(); render(); showToast("Subject saved.");
  });
  $("semesterSelect").addEventListener("change", e => { state.selectedSemesterId = e.target.value; render(); });
  $("addSemesterBtn").addEventListener("click", addSemester);
  $("renameSemesterBtn").addEventListener("click", () => {
    const s = selectedSemester(), name = prompt("Rename semester:", s.name);
    if (name === null) return; if (!name.trim()) return showToast("Semester name cannot be empty.");
    s.name = name.trim().slice(0,50); render(); showToast("Semester renamed.");
  });
  $("deleteSemesterBtn").addEventListener("click", () => {
    if (state.semesters.length === 1) return showToast("Keep at least one semester in your workspace.");
    const s = selectedSemester(); if (!confirm(`Delete ${s.name} and all its subjects? This cannot be undone.`)) return;
    state.semesters = state.semesters.filter(x=>x.id!==s.id); state.selectedSemesterId = state.semesters[0].id; render(); showToast("Semester deleted.");
  });
  $("addSubjectBtn").addEventListener("click", () => addSubjectToSemester());
  $("emptyAddBtn").addEventListener("click", () => addSubjectToSemester());
  $("managerAddBtn").addEventListener("click", () => openModal(null, true));
  $("libraryList").addEventListener("click", e => {
    const edit = e.target.closest("[data-library-edit]"), del = e.target.closest("[data-library-delete]"), add = e.target.closest("[data-library-add]");
    if (edit) openModal(state.library.find(s=>s.id===edit.dataset.libraryEdit), true);
    if (del) { state.library = state.library.filter(s=>s.id!==del.dataset.libraryDelete); render(); showToast("Library subject deleted."); }
    if (add) { const s=state.library.find(x=>x.id===add.dataset.libraryAdd); addSubjectToSemester(s); showToast("Subject added to current semester."); }
  });
  $("closeModal").addEventListener("click", closeModal); $("cancelModal").addEventListener("click", closeModal);
  $("modalBackdrop").addEventListener("click", e => { if (e.target === $("modalBackdrop")) closeModal(); });
  $("printBtn").addEventListener("click", () => window.print());
  $("exportBtn").addEventListener("click", e => {
    if (e.shiftKey) { $("importFile").click(); return; }
    const blob = new Blob([JSON.stringify(state,null,2)], {type:"application/json"});
    const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download="ptu-cgpa-backup.json"; a.click(); URL.revokeObjectURL(a.href); showToast("Backup exported.");
  });
  $("importFile").addEventListener("change", async e => {
    const file=e.target.files[0]; if(!file)return;
    try {
      const data=JSON.parse(await file.text());
      if(!Array.isArray(data.semesters)||!Array.isArray(data.library)) throw new Error();
      if(!confirm("Import this backup and replace your current calculator data?")) return;
      state=data; state=loadImportedState(state); render(); showToast("Backup imported.");
    } catch { showToast("That file is not a valid PTU calculator backup."); }
    e.target.value="";
  });
  function loadImportedState(data) {
    return {semesters:data.semesters.map((s,i)=>({id:String(s.id||uid()),name:String(s.name||`Semester ${i+1}`),subjects:Array.isArray(s.subjects)?s.subjects.map(normaliseSubject):[]})),
      library:Array.isArray(data.library)?data.library.map(normaliseSubject):[],selectedSemesterId:data.selectedSemesterId};
  }
  // Export and import are both available from the top-right backup control.
  $("exportBtn").addEventListener("contextmenu", e => { e.preventDefault(); $("importFile").click(); });
  document.querySelectorAll(".nav-item").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(x=>x.classList.toggle("active",x===btn));
    document.querySelectorAll(".page-view").forEach(x=>x.classList.remove("active"));
    $(`${btn.dataset.view}View`).classList.add("active"); $("crumb").textContent=btn.textContent.trim();
  }));
  $("gradeGuide").innerHTML = GRADE_SCALE.map(g=>`<div class="grade-card"><b>${g.grade}</b><span>${g.point===null?"—":g.point+" points"}</span><small>${g.description}</small></div>`).join("");
  // Shift-click the backup icon to import a previously exported JSON backup.
  $("exportBtn").title = "Export backup · Shift-click to import";
  render();
})();