(window.ATLAS=window.ATLAS||[]).push(
{id:'eq-delta',c:'eq',s:'Równania kwadratowe',n:'Delta i pierwiastki równania kwadratowego',t:String.raw`\Delta=b^2-4ac,\qquad x_{1,2}=\frac{-b\pm\sqrt{\Delta}}{2a}`,l:'p',k:1,kw:'delta rownanie kwadratowe pierwiastki',
sym:[String.raw`\(a\neq0,\ b,\ c\) – współczynniki równania \(ax^2+bx+c=0\)`,String.raw`\(\Delta\) – wyróżnik; \(\Delta>0\): dwa rozwiązania, \(\Delta=0\): jedno (\(x_0=\tfrac{-b}{2a}\)), \(\Delta<0\): brak rozwiązań rzeczywistych`],
why:String.raw`Dopełniamy do kwadratu: \(ax^2+bx+c=a\left[\left(x+\tfrac{b}{2a}\right)^2-\tfrac{\Delta}{4a^2}\right]\). Równanie daje \(\left(x+\tfrac{b}{2a}\right)^2=\tfrac{\Delta}{4a^2}\). Kwadrat nie bywa ujemny, więc rozwiązania istnieją tylko dla \(\Delta\ge0\).`,
when:'Gdy równania kwadratowego nie da się łatwo rozłożyć na czynniki.',
ex:[String.raw`Rozwiąż \(x^2-5x+6=0\).`,[String.raw`\(a=1,\ b=-5,\ c=6\)`,String.raw`\(\Delta=25-24=1\)`,String.raw`\(x_1=\tfrac{5-1}{2}=2,\quad x_2=\tfrac{5+1}{2}=3\)`]],
err:String.raw`Zły znak przy \(-b\) (gdy \(b\) jest ujemne, wychodzi \(+\)). Brak nawiasu: \(b^2\) dla \(b=-5\) to \(25\), nie \(-25\). Dzielenie przez \(2a\), nie tylko przez \(2\).`},
{id:'eq-viete',c:'eq',s:'Równania kwadratowe',n:'Wzory Viète’a',t:String.raw`x_1+x_2=-\frac{b}{a},\qquad x_1\cdot x_2=\frac{c}{a}`,l:'r',k:1,kw:'viete vieta suma iloczyn pierwiastkow',
sym:[String.raw`\(x_1,x_2\) – pierwiastki równania \(ax^2+bx+c=0\)`,String.raw`Zakładamy \(a\neq0\) i \(\Delta\ge0\)`],
why:String.raw`Skoro \(ax^2+bx+c=a(x-x_1)(x-x_2)=a\left[x^2-(x_1+x_2)x+x_1x_2\right]\), porównanie współczynników przy \(x\) i wyrazu wolnego daje oba wzory.`,
when:String.raw`Gdy zadanie pyta o wyrażenia symetryczne pierwiastków (np. \(x_1^2+x_2^2\)) albo o znaki pierwiastków, bez ich obliczania.`,
ex:[String.raw`Dla \(x^2-7x+10=0\) oblicz \(x_1^2+x_2^2\).`,[String.raw`\(\Delta=49-40=9\ge0\), więc pierwiastki istnieją`,String.raw`\(x_1+x_2=7,\ x_1x_2=10\)`,String.raw`\(x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=49-20=29\)`]],
err:String.raw`Pomijanie warunku \(\Delta\ge0\) – bez niego „pierwiastki” nie istnieją. Znak: suma to \(-\tfrac{b}{a}\), nie \(\tfrac{b}{a}\).`}
);
