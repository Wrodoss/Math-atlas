const Store={
  get(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
};
const Fav={
  ids:new Set(Store.get('atlas.fav',[])),
  has(id){return this.ids.has(id)},
  toggle(id){this.ids.has(id)?this.ids.delete(id):this.ids.add(id);Store.set('atlas.fav',[...this.ids])}
};
