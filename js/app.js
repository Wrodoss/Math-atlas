const CATS=[
['alg','Algebra','Potęgi, pierwiastki, logarytmy, wzory skróconego mnożenia'],
['eq','Równania i nierówności','Równania kwadratowe, delta, wzory Viète’a'],
['fun','Funkcje','Własności i wykresy funkcji'],
['geo','Geometria płaska','Trójkąty, czworokąty, okręgi'],
['ana','Geometria analityczna','Punkty, odcinki, proste w układzie współrzędnych'],
['tri','Trygonometria','Funkcje i tożsamości trygonometryczne'],
['seq','Ciągi','Ciąg arytmetyczny i geometryczny'],
['ste','Stereometria','Bryły: objętości i pola'],
['pro','Kombinatoryka i prawdopodobieństwo','Zliczanie i szanse'],
['sta','Statystyka','Średnie, mediana, odchylenie'],
['adv','Matematyka rozszerzona','Granice, pochodne, optymalizacja']];
const LV={p:'podstawowy',r:'rozszerzony'};
const A=window.ATLAS||[];buildIndex(A);
const S={q:'',cat:'',lvl:'',fav:false};
const $=id=>document.getElementById(id);
const cnt=c=>A.filter(f=>f.c===c).length;
function card(f){
  const fav=Fav.has(f.id);
  return `<article class="card" data-c="${f.c}" id="${f.id}"><header><h3>${f.n}<span class="badge ${f.l}">${LV[f.l]}</span>${f.k?'<span class="badge r" title="Kluczowy wzór">★ ważny</span>':''}</h3>
  <div class="act"><button class="fav ${fav?'on':''}" data-fav="${f.id}" aria-label="Ulubione">★</button><button data-copy="${f.id}">Kopiuj</button></div></header>
  <div class="formula">$$${f.t}$$</div>${f.m?`<p class="mem">💡 ${f.m}</p>`:''}
  <details data-id="${f.id}"><summary>Wyjaśnienie i przykład</summary><div>
  <h4>Symbole</h4><ul>${f.sym.map(s=>`<li>${s}</li>`).join('')}</ul>
  <h4>Skąd to się bierze</h4><p>${f.why}</p>
  <h4>Kiedy stosować</h4><p>${f.when}</p>
  <h4>Przykład</h4><p>${f.ex[0]}</p><ol>${f.ex[1].map(s=>`<li>${s}</li>`).join('')}</ol>
  <h4>Typowe błędy</h4><p class="err">${f.err}</p></div></details></article>`;
}
function math(el){if(window.renderMathInElement)renderMathInElement(el,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\(',right:'\\)',display:false}],throwOnError:false})}
function render(){
  const home=!S.q&&!S.cat&&!S.fav,res=filterAtlas(A,S).filter(f=>!home||f.k);
  $('stats').textContent=`${A.length} wzorów z wyjaśnieniem · ${A.filter(f=>f.l==='r').length} na poziomie rozszerzonym`;
  $('tiles').innerHTML=CATS.map(([id,n,d])=>`<button class="tile ${S.cat===id?'on':''}" data-c="${id}" data-cat="${id}"><b>${n}</b><span>${cnt(id)||'wkrótce'} · ${d}</span></button>`).join('');
  $('levels').innerHTML=[['','Wszystkie'],['p','Podstawowy'],['r','Rozszerzony']].map(([v,n])=>`<button class="chip ${S.lvl===v?'on':''}" data-lvl="${v}">${n}</button>`).join('');
  $('favBtn').classList.toggle('on',S.fav);$('favN').textContent=Fav.ids.size;
  const rec=Store.get('atlas.recent',[]).map(id=>A.find(f=>f.id===id)).filter(Boolean);
  $('recentBox').hidden=!(home&&rec.length);
  $('recent').innerHTML=rec.map(f=>`<button class="chip" data-go="${f.id}">${f.n}</button>`).join('');
  const c=CATS.find(x=>x[0]===S.cat);
  $('viewHead').innerHTML=c?`<h2>${c[1]}</h2><p class="sub">${c[2]}</p>`:S.fav?'<h2>Ulubione</h2>':home?'<h2>Najważniejsze wzory</h2><p class="sub">Wybierz dział powyżej albo użyj wyszukiwarki.</p>':`<h2>Wyniki: ${res.length}</h2>`;
  $('list').innerHTML=res.length?res.map(card).join(''):`<p class="empty">${c&&!cnt(S.cat)?'Ten dział jest w przygotowaniu.':S.fav?'Nie masz jeszcze ulubionych. Kliknij ★ przy wzorze.':'Brak wyników. Spróbuj innego słowa.'}</p>`;
  math($('list'));
}
document.addEventListener('click',e=>{
  const t=e.target.closest('button');if(!t)return;const d=t.dataset;
  if(d.cat!==undefined){S.cat=S.cat===d.cat?'':d.cat;S.fav=false}
  else if(d.lvl!==undefined)S.lvl=d.lvl;
  else if(d.fav){Fav.toggle(d.fav)}
  else if(d.copy){const f=A.find(x=>x.id===d.copy);navigator.clipboard&&navigator.clipboard.writeText(f.t);t.textContent='Skopiowano';setTimeout(()=>t.textContent='Kopiuj',1200);return}
  else if(d.go){S.q='';S.cat='';S.fav=false;render();$(d.go).scrollIntoView();return}
  else if(t.id==='favBtn')S.fav=!S.fav;
  else if(t.id==='printBtn'){document.querySelectorAll('details').forEach(x=>x.open=true);print();return}
  else if(t.id==='themeBtn'){const h=document.documentElement,n=h.dataset.theme==='dark'?'light':'dark';h.dataset.theme=n;Store.set('atlas.theme',n);return}
  else if(t.id==='topBtn'){scrollTo({top:0,behavior:'smooth'});return}
  else return;
  render();
});
document.addEventListener('toggle',e=>{const d=e.target;if(d.open&&d.dataset&&d.dataset.id){const r=[d.dataset.id,...Store.get('atlas.recent',[]).filter(x=>x!==d.dataset.id)].slice(0,6);Store.set('atlas.recent',r)}},true);
$('q').addEventListener('input',e=>{S.q=e.target.value;render()});
$('home').addEventListener('click',e=>{e.preventDefault();Object.assign(S,{q:'',cat:'',lvl:'',fav:false});$('q').value='';render()});
addEventListener('scroll',()=>{$('topBtn').hidden=scrollY<400});
document.documentElement.dataset.theme=Store.get('atlas.theme','dark');
render();addEventListener('load',()=>math($('list')));
