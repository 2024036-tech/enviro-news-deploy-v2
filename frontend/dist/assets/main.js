const apiBase = '/api';

function el(id){ return document.getElementById(id) }

async function fetchNews(q=''){
  const params = new URLSearchParams();
  if(q) params.set('q', q);
  const res = await fetch(`${apiBase}/news?` + params.toString());
  if(!res.ok) return [];
  try{
    const data = await res.json();
    return Array.isArray(data) ? data : (data.news || []);
  }catch(e){
    console.error(e);
    return [];
  }
}

function renderResults(items){
  const root = el('results');
  root.innerHTML = '';
  if(!items || items.length===0){
    root.innerHTML = '<div class="note">검색 결과가 없습니다.</div>';
    return;
  }
  items.forEach(it=>{
    const a = document.createElement('a');
    a.href = it.url || '#';
    a.target = '_blank';
    a.rel = 'noreferrer';
    a.className = 'card';
    a.innerHTML = `<div><div class="title">${escapeHtml(it.title)}</div><div class="meta">${escapeHtml(it.summary)}</div></div><div><button class="btn" onclick="event.stopPropagation()">원문</button></div>`;
    root.appendChild(a);
  });
}

function escapeHtml(s){ return (s||'').replace(/[&<>"']/g, (m)=>({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;" })[m]) }

el('searchBtn').addEventListener('click', async ()=>{
  const q = el('q').value.trim();
  el('results').innerHTML = '<div class="note">로딩 중...</div>';
  const data = await fetchNews(q);
  renderResults(data);
});

document.getElementById('moreBtn').addEventListener('click', ()=>{
  document.getElementById('moreContent').classList.toggle('hidden');
});

document.getElementById('actionBtn').addEventListener('click', ()=>{
  document.getElementById('actionList').classList.toggle('hidden');
  // ensure orgLinks hidden when opening actions
  document.getElementById('orgLinks').classList.add('hidden');
});

document.getElementById('orgBtn').addEventListener('click', ()=>{
  document.getElementById('orgLinks').classList.toggle('hidden');
  document.getElementById('actionList').classList.add('hidden');
});

// initial load
window.addEventListener('load', async ()=>{
  const data = await fetchNews('환경');
  renderResults(data);
});
