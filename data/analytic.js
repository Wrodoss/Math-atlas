(window.ATLAS=window.ATLAS||[]).push(
{id:'ana-dist',c:'ana',s:'Odcinki',n:'Odległość dwóch punktów',t:String.raw`|AB|=\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}`,l:'p',k:1,kw:'dlugosc odcinka odleglosc punktow',
sym:[String.raw`\(A=(x_A,y_A),\ B=(x_B,y_B)\) – punkty w układzie współrzędnych`],
why:String.raw`Poziome i pionowe odległości punktów to \(|x_B-x_A|\) i \(|y_B-y_A|\). Tworzą przyprostokątne trójkąta prostokątnego, którego przeciwprostokątną jest \(AB\) – stąd twierdzenie Pitagorasa.`,
when:'Przy liczeniu długości odcinków, boków i przekątnych figur oraz promienia okręgu przez dwa punkty.',
ex:[String.raw`Oblicz \(|AB|\) dla \(A=(1,2),\ B=(4,6)\).`,[String.raw`\(x_B-x_A=3,\ y_B-y_A=4\)`,String.raw`\(|AB|=\sqrt{9+16}=\sqrt{25}=5\)`]],
err:String.raw`Zapomnienie o pierwiastku lub o podniesieniu różnic do kwadratu. Kolejność odejmowania nie ma znaczenia (kwadrat usuwa znak).`},
{id:'ana-mid',c:'ana',s:'Odcinki',n:'Środek odcinka',t:String.raw`S=\left(\frac{x_A+x_B}{2},\ \frac{y_A+y_B}{2}\right)`,l:'p',k:0,kw:'srodek odcinka',
sym:[String.raw`\(S\) – środek odcinka \(AB\)`],
why:'Środek leży w połowie drogi w poziomie i w pionie, więc każda współrzędna to średnia arytmetyczna współrzędnych końców.',
when:'Przy symetralnej odcinka, przekątnych równoległoboków, wyznaczaniu końca odcinka znając środek.',
ex:[String.raw`Wyznacz środek odcinka \(A=(-2,3),\ B=(4,7)\).`,[String.raw`\(x_S=\tfrac{-2+4}{2}=1\)`,String.raw`\(y_S=\tfrac{3+7}{2}=5\)`,String.raw`\(S=(1,5)\)`]],
err:'Mylenie współrzędnych x i y albo dzielenie przez 2 tylko jednej z nich.'}
);
