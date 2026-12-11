const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const KEY='ptu-campus-multidept-v1';const closedSet=new Set();
const gradePoints=Object.fromEntries(PTU_DATA.grades.map(g=>[g[0],g[2]]));
let profile=null,state={grades:{},electives:{}};
function safeLoad(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}}
function persist(){localStorage.setItem(KEY,JSON.stringify({profile,state}))}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function init(){const sel=$('#department');Object.entries(PTU_DATA.departments).forEach(([k,v])=>{const o=document.createElement('option');o.value=k;o.textContent=v.name;sel.append(o)});const saved=safeLoad();if(saved.profile){profile=saved.profile;state=saved.state||state;showDashboard()}else $('#profileScreen').classList.remove('hidden')}
function courseRows(sem){const curr=PTU_DATA.departments[profile.department].curriculum;return curr.semesters.find(s=>s.number===sem)?.courses||[]}
function key(sem,code){return `${profile.department}-${sem}-${code}`}
function coursesFor(sem){return courseRows(sem).map(c=>({code:c[0],name:c[1],credits:Number(c[2]),category:c[3]||'PCC',choice:c[4]||''}))}
function calculate(rows){let points=0,credits=0,graded=0;for(const c of rows){if(c.category==='HNC')continue;const g=state.grades[key(c.sem,c.code)];if(!g||g==='W')continue;points+=c.credits*(gradePoints[g]??0);credits+=c.credits;graded++}return {points,credits,graded,sgpa:credits?points/credits:null}}
function semStats(){return Array.from({length:8},(_,i)=>{const n=i+1,cs=coursesFor(n).map(c=>({...c,sem:n}));return {number:n,...calculate(cs)}})}
function showDashboard(){if(!profile)return;$('#profileScreen').classList.add('hidden');$('#dashboard').classList.remove('hidden');$('#welcomeName').textContent=profile.name.split(' ')[0];$('#studentMeta').textContent=`${profile.register}  ·  ${PTU_DATA.departments[profile.department].name}`;$('#deptChip').textContent=profile.department+' · 2024–25';render();window.scrollTo({top:0,behavior:'smooth'})}
function render(){renderSemesters();renderStats();persist()}
function renderSemesters(){const host=$('#semesterList');host.innerHTML='';for(let n=1;n<=8;n++){const courses=coursesFor(n).map(c=>({...c,sem:n}));const result=calculate(courses);const card=document.createElement('article');card.className='semester-card';const head=document.createElement('div');head.className='semester-head';head.innerHTML=`<div class="sem-bubble">${String(n).padStart(2,'0')}</div><div class="sem-heading"><h3>Semester ${n}</h3><small>${courses.length} subjects · ${courses.reduce((a,c)=>a+c.credits,0).toFixed(1).replace(/\.0$/,'')} credits</small></div><div class="sem-gpa"><small>SGPA</small><b>${result.sgpa===null?'—':result.sgpa.toFixed(2)}</b></div><button class="collapse" aria-label="Collapse semester">⌄</button>`;const body=document.createElement('div');body.className='semester-body';const table=document.createElement('div');table.className='course-table';if(!courses.length){table.innerHTML='<p class="muted">No course rows were detected for this semester in the supplied curriculum.</p>'}courses.forEach(c=>{const row=document.createElement('div');row.className='course-row';const k=key(n,c.code),cur=state.grades[k]||'';row.innerHTML=`<div class="course-info"><strong>${esc(c.name)}</strong><span>${esc(c.code)} · ${c.credits} credits · ${esc(c.category)}${c.category==='HNC'?' · Additional course (excluded from regular CGPA)':''}</span></div><div class="grade-control"><span class="credit-tag">${c.credits} cr</span><select aria-label="Grade for ${esc(c.name)}" data-grade="${esc(k)}"><option value="">Grade</option>${PTU_DATA.grades.map(g=>`<option value="${esc(g[0])}" ${cur===g[0]?'selected':''}>${esc(g[0])} · ${g[2]}</option>`).join('')}</select></div>`;table.append(row)});body.append(table);const cb=head.querySelector('.collapse');if(closedSet.has(n)){body.classList.add('closed');cb.classList.add('up')}cb.addEventListener('click',()=>{body.classList.toggle('closed');cb.classList.toggle('up');body.classList.contains('closed')?closedSet.add(n):closedSet.delete(n)});card.append(head,body);host.append(card)}host.querySelectorAll('[data-grade]').forEach(s=>s.addEventListener('change',e=>{const k=e.target.dataset.grade;if(e.target.value)state.grades[k]=e.target.value;else delete state.grades[k];render()}))}
function renderStats(){renderStats0();extras()}
function renderStats0(){const stats=semStats();let pts=0,cr=0,done=0,latest=null;stats.forEach(s=>{if(s.sgpa!==null){done++;pts+=s.points;cr+=s.credits;latest=s}});const cgpa=cr?pts/cr:null;$('#cgpaValue').innerHTML=(cgpa===null?'—':cgpa.toFixed(2))+'<small>/ 10</small>';$('#cgpaFoot').textContent=cgpa===null?'Add your grades to see your CGPA':`${done} semester${done===1?'':'s'} with grades · weighted by credits` ;$('#cgpaProgress').style.width=`${cgpa===null?0:Math.min(100,cgpa*10)}%`;$('#completedValue').textContent=`${done} / 8`;$('#creditsValue').textContent=cr.toFixed(1).replace(/\.0$/,'');$('#latestValue').textContent=latest?latest.sgpa.toFixed(2):'—'}
$('#profileForm').addEventListener('submit',e=>{e.preventDefault();profile={name:$('#studentName').value.trim(),register:$('#registerNo').value.trim(),department:$('#department').value};if(!profile.name||!profile.register||!profile.department)return;const old=safeLoad();state=old.profile?.register===profile.register&&old.profile?.department===profile.department?(old.state||{grades:{},electives:{}}):{grades:{},electives:{}};showDashboard()});
$('#editProfile').addEventListener('click',()=>{const saved=safeLoad();$('#studentName').value=profile.name;$('#registerNo').value=profile.register;$('#department').value=profile.department;$('#dashboard').classList.add('hidden');$('#profileScreen').classList.remove('hidden');window.scrollTo({top:0,behavior:'smooth'})});
$('#printBtn').addEventListener('click',()=>window.print());

/* ---- UI upgrades: theme, animated gauge, trend chart, target planner ---- */
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function setTheme(t,save=true){document.documentElement.dataset.theme=t;if(save)try{localStorage.setItem('ptu-theme',t)}catch{}}
let savedTheme=null;try{savedTheme=localStorage.getItem('ptu-theme')}catch{}
setTheme(savedTheme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'),false);
$('#themeBtn')?.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
let prevTheme;addEventListener('beforeprint',()=>{prevTheme=document.documentElement.dataset.theme;setTheme('light',false)});addEventListener('afterprint',()=>setTheme(prevTheme||'light',false));
const tier=(v,p)=>!v||v==='W'||p==null?'':p>=9?'a':p>=7?'b':p>=5?'c':'d';
const level=c=>c===null?['—','Add grades to begin']:c>=9?['Outstanding','Top of the class']:c>=8?['Excellent','Brilliant momentum']:c>=7?['Very good','Solid and steady']:c>=6?['Good','Room to climb']:['Keep going','Every credit counts'];
let shownCgpa=0,animId=0;
function animateCgpa(to){if(to===null){shownCgpa=0;return}const from=shownCgpa,t0=performance.now(),id=++animId,el=$('#cgpaValue');shownCgpa=to;if(reduce)return;(function f(t){if(id!==animId)return;const k=Math.min(1,(t-t0)/700),e=1-Math.pow(1-k,3);el.innerHTML=(from+(to-from)*e).toFixed(2)+'<small>/ 10</small>';if(k<1)requestAnimationFrame(f)})(t0)}
function extras(){try{extras0()}catch(e){console.warn('UI extras skipped:',e)}}
function extras0(){
 const st=semStats();let pts=0,cr=0;st.forEach(s=>{if(s.sgpa!==null){pts+=s.points;cr+=s.credits}});
 const cgpa=cr?pts/cr:null,[t,m]=level(cgpa);
 $('#ringArc').style.strokeDashoffset=339.3*(1-(cgpa||0)/10);
 $('#tier').textContent=t;$('#tierMsg').textContent=m;animateCgpa(cgpa);
 $('#trend').innerHTML=st.map(s=>`<div class="bar"><div class="col"><i class="${s.sgpa?'':'empty'}" style="height:${s.sgpa?s.sgpa*10:4}%">${s.sgpa?`<em>${s.sgpa.toFixed(2)}</em>`:''}</i></div><span>S${s.number}</span></div>`).join('');
 $$('[data-grade]').forEach(s=>s.dataset.tier=tier(s.value,gradePoints[s.value]));
 $$('.semester-card').forEach((c,i)=>{const cs=coursesFor(i+1).filter(x=>x.category!=='HNC'),g=cs.filter(x=>state.grades[key(i+1,x.code)]).length;c.style.setProperty('--p',(cs.length?g/cs.length*100:0)+'%')});
 planner(pts,cr)}
function planner(pts,cr){const out=$('#plan'),t=parseFloat($('#target').value);if(!(t>0)){out.textContent='Enter a target to see what you need.';return}
 let total=0;for(let n=1;n<=8;n++)coursesFor(n).forEach(c=>{if(c.category!=='HNC')total+=c.credits});
 const rem=total-cr;if(rem<=0){out.textContent=cr?`All credits graded — your CGPA is ${(pts/cr).toFixed(2)}.`:'No credits found.';return}
 const need=(t*total-pts)/rem;
 if(need>10)out.innerHTML=`<b>Out of reach</b> — even straight 10s on the remaining ${rem} credits won't get you to ${t}.`;
 else if(need<=0)out.innerHTML=`<b>Locked in!</b> You're already on track for ${t}.`;
 else{const g=PTU_DATA.grades.filter(x=>x[2]>=need).sort((x,y)=>x[2]-y[2])[0];out.innerHTML=`Average <b>${need.toFixed(2)}</b> grade points on the remaining ${rem} credits${g?` (about <b>${g[0]}</b> or better)`:''}.<small>Estimate — assumes every listed course counts.</small>`}}
$('#target')?.addEventListener('input',extras);
init();
