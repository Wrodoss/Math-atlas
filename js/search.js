const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').toLowerCase();
function buildIndex(list){list.forEach(f=>{f._i=norm([f.n,f.t,f.s,(f.kw||''),f.sym.join(' ')].join(' '))})}
function filterAtlas(list,{q,cat,lvl,fav}){
  const w=norm(q||'').split(/\s+/).filter(Boolean);
  return list.filter(f=>(!cat||f.c===cat)&&(!lvl||f.l===lvl)&&(!fav||Fav.has(f.id))&&w.every(t=>f._i.includes(t)));
}
