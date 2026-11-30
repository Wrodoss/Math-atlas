# Matematyczny Atlas – wzory maturalne

Statyczna strona (HTML/CSS/JS + KaTeX z CDN). Etap 1: pełny interfejs i pierwsze 12 wzorów w pełnym formacie.

## Uruchomienie
Otwórz `index.html` w przeglądarce (do renderowania wzorów potrzebny internet – KaTeX z CDN).

## Publikacja na GitHub Pages
1. Utwórz repozytorium na github.com (publiczne).
2. Wgraj całą zawartość tego folderu (`index.html`, `css/`, `js/`, `data/`).
3. Settings → Pages → Source: „Deploy from a branch”, branch `main`, folder `/ (root)` → Save.
4. Po 1–2 minutach strona działa pod `https://TWOJ-LOGIN.github.io/NAZWA-REPO/`.

## Dodawanie wzorów
Utwórz plik w `data/` (wzoruj się na `data/algebra.js`), dodaj `<script defer>` w `index.html` przed `js/search.js`.
Pola: `id, c (dział), s (podkategoria), n, t (TeX), l ('p'/'r'), k (ważny), kw, sym, why, when, ex, err`.
Poziomy (p/r) i zakres wymagań zweryfikuj w aktualnym informatorze CKE.
