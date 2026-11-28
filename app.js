const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const STORAGE_KEY='ptu-smart-cgpa-v2';
const gradePoints=Object.fromEntries(PTU_CURRICULUM.grades.map(g=>[g[0],g[2]]));
let state=loadState();
function loadState(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||{grades:{},electives:{}}}catch{return {grades:{},electives:{}}}}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
function courseKey(sem,code){return `${sem}-${code}`}
function getCourseList(sem){return PTU_CURRICULUM.semesters.find(s=>s.number===sem).courses}
function chosenCourses(sem){
 const rows=getCourseList(sem); const out=[];
 for(const c of rows){const [code,name,credits,category,choice]=c;
  if(choice==='choice-language'){if(state.electives[choice]===code)out.push({code,name,credits,category});continue}
  if(choice&&choice.startsWith('elective-')){const chosen=state.electives[choice];if(chosen){const item=PTU_CURRICULUM.electives[choice].find(e=>e[0]===chosen);if(item)out.push({code:item[0],name:item[1],credits,category,slot:choice})}else out.push({code,name,credits,category,slot:choice,unselected:true});continue}
  out.push({code,name,credits,category});
 }
 if(sem===4&&!state.electives['choice-language'])out.push({code:'CHOICE',name:'Choose Foreign Language or Design Thinking',credits:2,category:'AEC',slot:'choice-language',unselected:true});
 return out;
}
function calc(courses){let points=0,credits=0,graded=0;for(const c of courses){if(c.category==='HNC')continue;const g=state.grades[courseKey(c.sem,c.code)];if(!g||g==='W')continue;points+=c.credits*(gradePoints[g]??0);credits+=c.credits;graded++;}return {points,credits,graded,sgpa:credits?points/credits:null}}
function allSemesterStats(){return PTU_CURRICULUM.semesters.map(s=>{const cs=chosenCourses(s.number).map(c=>({...c,sem:s.number}));return {number:s.number,...calc(cs)}})}
function render(){renderSemesters();renderStats();save()}
function renderSemesters(){const host=$('#semesterList');host.innerHTML='';PTU_CURRICULUM.semesters.forEach(s=>{
 const courses=chosenCourses(s.number).map(c=>({...c,sem:s.number}));const result=calc(courses);const card=document.createElement('article');card.className='semester-card';
 const head=document.createElement('div');head.className='semester-head';head.innerHTML=`<div class="sem-number">${String(s.number).padStart(2,'0')}</div><div class="sem-title"><h3>Semester ${s.number}</h3><span>${courses.length} entries · ${courses.reduce((a,c)=>a+(c.unselected?0:c.credits),0)} credits listed</span></div><div class="sem-result"><small>SGPA</small><strong>${result.sgpa===null?'—':result.sgpa.toFixed(2)}</strong></div><button class="collapse-btn" aria-label="Toggle semester">⌄</button>`;
 const body=document.createElement('div');body.className='semester-body';const table=document.createElement('div');table.className='course-table';
 courses.forEach(c=>{const row=document.createElement('div');row.className='course-row';
 if(c.unselected){const options=c.slot==='choice-language'?[['HSUA104','Foreign Language'],['HSUA106','Design Thinking']]:PTU_CURRICULUM.electives[c.slot];row.classList.add('elective-row');row.innerHTML=`<div class="course-info"><strong>${escapeHTML(c.name)}</strong><span>${c.code} · ${c.credits} credits · ${c.category}</span></div><div class="elective-control"><select aria-label="Choose elective" data-elective="${c.slot}"><option value="">Select your option</option>${options.map(o=>`<option value="${o[0]}" ${state.electives[c.slot]===o[0]?'selected':''}>${escapeHTML(o[0]+' — '+o[1])}</option>`).join('')}</select></div>`;
 }else{const key=courseKey(c.sem,c.code);const current=state.grades[key]||'';row.innerHTML=`<div class="course-info"><strong>${escapeHTML(c.name)}</strong><span>${escapeHTML(c.code)} · ${c.credits} credits · ${c.category}${c.category==='HNC'?' · Additional course (excluded from regular CGPA)':''}${c.category==='ANC'?' · Ancillary stream (included in regular CGPA)':''}</span></div><div class="grade-control"><span class="credit-tag">${c.credits} cr</span><select aria-label="Grade for ${escapeHTML(c.name)}" data-grade="${escapeHTML(key)}"><option value="">Grade</option>${PTU_CURRICULUM.grades.map(g=>`<option value="${g[0]}" ${current===g[0]?'selected':''}>${g[0]}</option>`).join('')}</select></div>`;}
 table.append(row)});
 body.append(table);head.querySelector('.collapse-btn').addEventListener('click',()=>{body.classList.toggle('hidden');head.querySelector('.collapse-btn').classList.toggle('rotated')});card.append(head,body);host.append(card);
 });
 host.querySelectorAll('[data-grade]').forEach(sel=>sel.addEventListener('change',e=>{if(e.target.value)state.grades[e.target.dataset.grade]=e.target.value;else delete state.grades[e.target.dataset.grade];render()}));
 host.querySelectorAll('[data-elective]').forEach(sel=>sel.addEventListener('change',e=>{const slot=e.target.dataset.elective;if(e.target.value)state.electives[slot]=e.target.value;else delete state.electives[slot];render()}));
}
function renderStats(){const stats=allSemesterStats();let totalPoints=0,totalCredits=0,done=0,latest=null;stats.forEach(s=>{if(s.sgpa!==null){done++;totalPoints+=s.points;totalCredits+=s.credits;latest=s}});const cgpa=totalCredits?totalPoints/totalCredits:null;$('#cgpaValue').textContent=cgpa===null?'—':cgpa.toFixed(2);$('#cgpaFoot').textContent=cgpa===null?'Enter grades to calculate':`${(cgpa*10).toFixed(1)}% equivalent · PTU conversion`;$('#cgpaProgress').style.width=`${cgpa===null?0:Math.min(100,cgpa*10)}%`;$('#completedValue').innerHTML=`${done} <small>/ 8</small>`;$('#creditsValue').textContent=totalCredits.toFixed(1).replace('.0','');$('#latestValue').textContent=latest?latest.sgpa.toFixed(2):'—';$('#latestFoot').textContent=latest?`Semester ${latest.number}`:'No grades entered yet'}
function renderGradeTable(){$('#gradeTable').innerHTML=PTU_CURRICULUM.grades.map(g=>`<div class="grade-line"><strong>${g[0]}</strong><span>${g[1]}</span><b>${g[2]}</b><small>${g[3]}</small></div>`).join('')}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]))}
function setView(name){$$('.view').forEach(v=>v.classList.add('hidden'));$(`#${name}View`).classList.remove('hidden');$$('.nav').forEach(b=>b.classList.toggle('active',b.dataset.view===name));$('#pageTitle').textContent=({calculator:'Your academic overview',guide:'Understand your grades',about:'Curriculum and calculation details'})[name];window.scrollTo({top:0,behavior:'smooth'})}
$$('.nav').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
$('#resetBtn').addEventListener('click',()=>{if(confirm('Clear all grades and elective selections saved in this browser?')){state={grades:{},electives:{}};render()}});
$('#printBtn').addEventListener('click',()=>window.print());
renderGradeTable();render();
