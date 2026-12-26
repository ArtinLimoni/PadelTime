<div align="center">

<p align="center">
<h1 align="center">
  <img src="padeltime-html/images/padellogo.png"
       width="65"
       valign="middle"
       alt="PadelTime Logo" />
  <font color="#F0F6FC">PADEL</font><font color="#2F81F7">TIME</font>
</h1>

<hr />


  ### Luaj më shumë. Prit më pak.

  **Platformë demonstrative për prezantimin e fushave të padelit, çmimeve dhe përvojës së rezervimit.**

  <p>
    <img src="padeltime-html/images/mainimg.png" alt="PadelTime - Fusha e padelit" width="820" />
  </p>

  <p>
    <a href="https://github.com/ArtinLimoni/PadelTime">
      <img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub Repository" />
    </a>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/jQuery-0769AD?style=for-the-badge&logo=jquery&logoColor=white" alt="jQuery" />
    <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
    <img src="https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  </p>

  <p>
    <img src="https://img.shields.io/badge/Project-Student%20Project-0A7B5A?style=flat-square" alt="Student Project" />
    <img src="https://img.shields.io/badge/Status-Demonstration%20Project-orange?style=flat-square" alt="Project Status" />
    <img src="https://img.shields.io/badge/Language-Albanian-blue?style=flat-square" alt="Language Albanian" />
  </p>

</div>

---

## Përmbajtja

- [Rreth projektit](#-rreth-projektit)
- [Pamje e projektit](#-pamje-e-projektit)
- [Veçoritë](#-veçoritë)
- [Fushat dhe çmimet](#-fushat-dhe-çmimet)
- [Teknologjitë](#-teknologjitë)
- [Struktura e projektit](#-struktura-e-projektit)
- [Instalimi dhe ekzekutimi](#-instalimi-dhe-ekzekutimi)
  - [Versioni HTML/CSS/JavaScript](#1-versioni-htmlcssjavascript)
  - [Versioni React](#2-versioni-react)
- [Ruajtja e të dhënave dhe kufizimet](#-ruajtja-e-të-dhënave-dhe-kufizimet)
- [Kontribuesit](#-kontribuesit)
- [Licenca](#-licenca)

---

## 🎾 Rreth projektit

**PadelTime** është një projekt demonstrues i një platforme web për një qendër të padelit. Qëllimi i tij është të paraqesë fushat, të ofrojë informacione rreth çmimeve dhe të demonstrojë rrjedhën e një përvoje digjitale për vizitorët dhe lojtarët.

Projekti përmban dy implementime të ndara:

- **`padeltime-html/`** — version i ndërtuar me HTML5, CSS3 dhe JavaScript, me përdorim të jQuery për ndërveprimet në faqe.
- **`react/`** — version i ndërtuar me React 19 dhe Vite, i fokusuar në paraqitjen, filtrimin dhe renditjen e fushave.

Të dy versionet përdorin asetet vizuale të PadelTime, ndërsa secili ka strukturën dhe mënyrën e vet të ekzekutimit.

## 🖼️ Pamje e projektit

<table>
  <tr>
    <td align="center" width="50%">
      <strong>Fusha Panoramike</strong><br />
      <img src="padeltime-html/images/fusha1.png" alt="Fusha Panoramike" width="100%" />
    </td>
    <td align="center" width="50%">
      <strong>Fusha Arena</strong><br />
      <img src="padeltime-html/images/mainimg.png" alt="Fusha Arena" width="100%" />
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <strong>Fusha Perëndimi</strong><br />
      <img src="padeltime-html/images/fusha2.png" alt="Fusha Perëndimi" width="100%" />
    </td>
    <td align="center" width="50%">
      <strong>Pajisjet e padelit</strong><br />
      <img src="padeltime-html/images/racket.png" alt="Raketë padeli" width="100%" />
    </td>
  </tr>
</table>

## ✨ Veçoritë

### Versioni HTML/CSS/JavaScript

- **Faqja kryesore** — prezantim i PadelTime, fushave dhe informacioneve kryesore.
- **Katalogu i fushave** — paraqitja e tri fushave me karakteristikat dhe çmimet përkatëse.
- **Detajet e fushës** — strukturë për shfaqjen e informatave specifike të secilës fushë.
- **Faqja e çmimeve** — tabela e tarifave sipas orarit dhe kohëzgjatjes, zbritjet për anëtarët dhe llogaritësi i kostos.
- **Formulari i kontaktit** — validim i të dhënave dhe ruajtje lokale e mesazheve në shfletues.
- **Logjika e llogarive** — funksione për regjistrim, hyrje, dalje, përditësim të profilit dhe menaxhim të anëtarësimit në demonstrim.
- **Logjika e rezervimit** — skedar JavaScript me validim të të dhënave, përllogaritje të kostos dhe kontroll të orareve.
- **Pyetje të shpeshta (FAQ)** — informacione ndihmëse për lojtarët.
- **Dizajn responsive** — organizim i ndërfaqes për madhësi të ndryshme të ekranit.

> **Shënim për gjendjen e skedarëve:** Në ZIP-in aktual, `llogaria.html` dhe `rezervo.html` janë skedarë bosh. Për këtë arsye, logjika JavaScript e llogarisë dhe rezervimit është e pranishme në projekt, por faqet përkatëse nuk janë të kompletuara në këtë kopje.

### Versioni React

- Ndërfaqe e ndërtuar me komponentë të ripërdorshëm.
- Paraqitja e tri fushave përmes kartelave.
- Filtrimi sipas llojit të fushës: të brendshme dhe të jashtme.
- Renditja e fushave sipas çmimit, nga më i ulëti te më i larti dhe anasjelltas.
- Komponentë të ndarë për navigimin, kartelat, etiketat e çmimeve dhe footer-in.

> Versioni React në këtë ZIP paraqet faqen e fushave. Funksionalitetet e autentikimit dhe rezervimit të versionit HTML nuk janë implementuar në versionin React.

## 🏟️ Fushat dhe çmimet

PadelTime paraqet tri fusha, secila me veçori të ndryshme.

| Fusha | Lloji | Çmimi orientues në të dhënat e projektit | Përshkrimi |
|---|---|---:|---|
| **Fusha Panoramike** | E brendshme | **€24/orë** | Mure xhami 360°, bar artificial blu, ndriçim LED dhe tribunë për shikues. |
| **Fusha Arena** | E brendshme | **€20/orë** | Fushë për ndeshje dhe turne, me ndriçim profesional dhe tabelë elektronike të rezultatit. |
| **Fusha Perëndimi** | E jashtme | **€16/orë** | Lojë në ambient të hapur, me pamje nga malet dhe ndriçim për lojë në mbrëmje. |

### Tarifat sipas orarit

Versioni HTML përmban edhe një tabelë të veçantë tarifash sipas kohës së rezervimit:

| Orari | 60 minuta | 90 minuta | Zbritja për anëtarët |
|---|---:|---:|---:|
| Mëngjes (08:00–16:00) | €16 | €22 | 20% |
| Mbrëmje (16:00–23:00) | €22 | €30 | 15% |
| Fundjavë | €24 | €33 | 10% |
| Qira raketash | €3 | €4 | Falas |

- Çmimet në tabelën e tarifave janë **për fushë**, jo për lojtar.
- Qiraja e raketave llogaritet për raketë.
- Të dhënat e çmimeve të fushave në katalog dhe tabela e tarifave sipas orarit janë dy paraqitje të ndara në kodin aktual; nuk janë të unifikuara në një konfigurim të vetëm.

## 🧰 Teknologjitë

| Teknologjia | Përdorimi |
|---|---|
| **HTML5** | Struktura e faqeve në versionin klasik. |
| **CSS3** | Stilet, layout-i dhe dizajni responsive. |
| **JavaScript** | Logjika dhe ndërveprimet e aplikacionit. |
| **jQuery 3.7.1** | Manipulimi i DOM-it dhe eventet në versionin HTML. |
| **React 19** | Ndërtimi i ndërfaqes me komponentë në versionin React. |
| **Vite 6** | Serveri i zhvillimit dhe procesi i build-it për React. |
| **Tailwind CSS 4** | Stilizimi në versionin React. |
| **Lucide React** | Ikonat në versionin React. |
| **LocalStorage** | Ruajtja lokale e të dhënave demonstruese në versionin HTML. |

## 📁 Struktura e projektit

Struktura më poshtë pasqyron skedarët e projektit në ZIP, duke lënë jashtë `node_modules/` dhe skedarët ndihmës të macOS (`__MACOSX/`), të cilët nuk janë pjesë e kodit burimor që duhet mirëmbajtur.

```text
PadelTime-main/
│
├── README.md
│
├── padeltime-html/
│   ├── index.html
│   ├── fushat.html
│   ├── fusha.html
│   ├── cmimet.html
│   ├── kontakt.html
│   ├── llogaria.html
│   ├── rezervo.html
│   ├── 404.html
│   │
│   ├── css/
│   │   └── style.css
│   │
│   ├── images/
│   │   ├── padellogo.png
│   │   ├── mainimg.png
│   │   ├── fusha1.png
│   │   ├── fusha2.png
│   │   └── racket.png
│   │
│   └── js/
│       ├── vendor/
│       │   └── jquery-3.7.1.min.js
│       ├── data.js
│       ├── main.js
│       ├── auth.js
│       ├── account.js
│       ├── booking.js
│       ├── contact.js
│       ├── court-detail.js
│       ├── courts.js
│       └── pricing.js
│
└── react/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    │
    ├── public/
    │   └── images/
    │       ├── padellogo.png
    │       ├── mainimg.png
    │       ├── fusha1.png
    │       ├── fusha2.png
    │       └── racket.png
    │
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── index.css
        │
        ├── components/
        │   ├── Header.jsx
        │   ├── CourtCard.jsx
        │   ├── PriceTag.jsx
        │   ├── Footer.jsx
        │   ├── FilterBar.jsx
        │   └── Wordmark.jsx
        │
        ├── data/
        │   └── courts.js
        │
        └── pages/
            └── CourtsPage.jsx
```

## 🚀 Instalimi dhe ekzekutimi

Për ta ekzekutuar projektin lokalisht, klono fillimisht repository-n:

```bash
git clone https://github.com/ArtinLimoni/PadelTime.git
cd PadelTime
```

### 1. Versioni HTML/CSS/JavaScript

Ky version nuk kërkon instalim të paketave për të hapur faqet statike. Për të shmangur kufizimet e hapjes direkte të skedarëve, rekomandohet përdorimi i një serveri lokal.

Me Python 3:

```bash
cd padeltime-html
python3 -m http.server 8000
```

Pastaj hape në shfletues:

```text
http://localhost:8000
```

Faqja kryesore është `index.html`. Mund të navigosh edhe te `fushat.html`, `cmimet.html` dhe `kontakt.html`.

Për ta ndalur serverin, shtyp `CTRL + C` në terminal.

### 2. Versioni React

**Kërkesat paraprake:**
- Node.js (rekomandohet një version LTS)
- npm

Hape terminalin në dosjen e projektit dhe ekzekuto:

```bash
cd react
npm install
npm run dev
```

Vite do të shfaqë adresën lokale në terminal, zakonisht:

```text
http://localhost:5173
```

Hape adresën në shfletues për ta parë aplikacionin.

**Për të krijuar versionin production:**

```bash
npm run build
```

Skedarët e optimizuar do të krijohen në dosjen `dist/`.

**Për ta testuar build-in lokalisht:**

```bash
npm run preview
```

## 💾 Ruajtja e të dhënave dhe kufizimet

Versioni HTML përdor `localStorage` për të ruajtur disa të dhëna demonstruese, si llogaritë, sesionin, rezervimet dhe mesazhet e kontaktit.

Ky implementim është vetëm për demonstrim në shfletues:

- Nuk ka backend apo databazë të centralizuar.
- Të dhënat ruhen lokalisht në shfletuesin e përdoruesit.
- Llogaritë dhe fjalëkalimet nuk trajtohen me mekanizma sigurie të përshtatshëm për prodhim.
- Të dhënat nuk sinkronizohen mes pajisjeve apo shfletuesve.
- Funksionalitetet e rezervimit dhe llogarisë nuk duhet të konsiderohen sistem real rezervimi/autentikimi në këtë gjendje të projektit.

Për përdorim real do të nevojitej një backend, databazë, autentikim i sigurt dhe validim i rezervimeve në server.

## 👥 Kontribuesit

Kontributet dhe sugjerimet për përmirësimin e projektit janë të mirëseardhura.

- **Repository owner:** [ArtinLimoni](https://github.com/ArtinLimoni)

Për të kontribuar:

1. Bëj Fork repository-n.
2. Krijo një branch për ndryshimet:
   ```bash
   git checkout -b feature/emri-i-funksionalitetit
   ```
3. Ruaji ndryshimet me një commit:
   ```bash
   git commit -m "Add: përshkrimi i ndryshimit"
   ```
4. Dërgo branch-in në GitHub:
   ```bash
   git push origin feature/emri-i-funksionalitetit
   ```
5. Hap një Pull Request.

## 📄 Licenca

Në versionin aktual të repository-t nuk është përfshirë një skedar `LICENSE`. Prandaj, licenca e projektit nuk është e specifikuar.

Nëse dëshiron që projekti të jetë open-source, shto një skedar licence (për shembull MIT) dhe përcakto kushtet e përdorimit, modifikimit dhe shpërndarjes.

---

<div align="center">

  **PADEL TIME**  
  *Luaj më shumë. Prit më pak.*

  <sub>© 2026 PadelTime · Projekt studentor</sub>

</div>
