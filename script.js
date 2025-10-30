/* DADOS */
const projetos = [
  { nome: "Campanha do Agasalho", descricao: "Arrecadação de agasalhos, cobertores e peças de inverno.", categoria: "Social" },
  { nome: "Educação para Todos", descricao: "Reforço escolar e material didático para crianças.", categoria: "Educação" },
  { nome: "Cuidando dos Animais", descricao: "Apoio a abrigos e resgate de animais de rua.", categoria: "Animais" },
  { nome: "ReciclaCidade", descricao: "Projetos de reciclagem e educação ambiental.", categoria: "Ambiental" }
];

let voluntarios = JSON.parse(localStorage.getItem("voluntarios")) || [];

/* HELPERS */
function badgeClass(categoria){ switch(categoria){ case "Social": return "badge badge-social"; case "Educação": return "badge badge-edu"; case "Animais": return "badge badge-animals"; case "Ambiental": return "badge badge-ambiental"; default: return "badge"; } }
function escapeHtml(str){ return String(str).replace(/[&<>"'`=\/]/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','/':'&#x2F;','`':'&#x60;','=':'&#x3D;'}[s])); }

/* TOAST */
const toastEl = document.getElementById('toast');
function showToast(msg,ms=3000){ toastEl.textContent=msg; toastEl.classList.add('show'); setTimeout(()=>toastEl.classList.remove('show'),ms); }

/* TEMPLATE E RENDER */
function templateProjeto(p){ return `<article class="project-card"><div><h3>${p.nome}</h3><p>${p.descricao}</p></div><div class="project-meta"><span class="${badgeClass(p.categoria)}">${p.categoria}</span><div><button class="btn btn-primary" data-projeto="${escapeHtml(p.nome)}">Quero Ajudar</button></div></div></article>`; }
function carregarProjetos(){ const c=document.getElementById('listaProjetos'); c.innerHTML=projetos.map(templateProjeto).join(''); c.querySelectorAll('button[data-projeto]').forEach(b=>b.addEventListener('click',e=>showToast(`Você se interessou por: ${e.currentTarget.dataset.projeto}`))); }

/* VOLUNTÁRIOS */
function mostrarVoluntarios(){ const ul=document.getElementById('listaVoluntarios'); ul.innerHTML=''; if(voluntarios.length===0){ul.innerHTML='<li class="muted">Nenhum voluntário cadastrado ainda.</li>';return;} voluntarios.forEach(v=>{const li=document.createElement('li'); li.textContent=`${v.nome} — ${v.interesse}`; ul.appendChild(li);}); }

document.addEventListener('DOMContentLoaded', ()=>{ carregarProjetos(); mostrarVoluntarios(); // SPA simple
  const links=document.querySelectorAll('nav a[href^="#"], .hero-ctas a'); links.forEach(a=>{ a.addEventListener('click', e=>{ e.preventDefault(); const id=a.getAttribute('href').replace('#',''); document.querySelectorAll('main section').forEach(s=>s.style.display=s.id===id?'block':'none'); window.scrollTo({top:0,behavior:'smooth'}); }); }); document.querySelectorAll('main section').forEach(s=>s.style.display=s.id==='sobre'?'block':'none'); const menuToggle=document.querySelector('.menu-toggle'); if(menuToggle){ menuToggle.addEventListener('click', ()=>{ const nav=document.getElementById('main-nav'); nav.classList.toggle('open'); nav.querySelector('.nav-list').style.display = nav.classList.contains('open') ? 'flex' : ''; }); } });
