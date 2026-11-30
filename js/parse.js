/* Format: id|dział|podkategoria|nazwa|TeX|poziom p/r|ważny 0/1|symbole;;..|skąd|kiedy|zadanie|kroki;;..|błędy|jak zapamiętać */
function D(txt){(window.ATLAS=window.ATLAS||[]).push(...txt.split('\n').filter(l=>l.trim()).map(l=>{const p=l.split('|');
return{id:p[0],c:p[1],s:p[2],n:p[3],t:p[4],l:p[5],k:+p[6],kw:p[2]+' '+p[3],sym:p[7].split(';;'),why:p[8],when:p[9],ex:[p[10],p[11].split(';;')],err:p[12],m:p[13]||''}}))}
