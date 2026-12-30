# Genfund – udvikling og udgivelse

Genfund er en app til at holde styr på genbrug og upcycling: hvad der er købt,
hvad der er brugt på at sætte det i stand, hvad det er solgt for – og hvordan
økonomien ser ud.

Appen er bygget præcis som strik-appen: en *Progressive Web App* (PWA) i én
`index.html`, som iPhonen kan lægge på hjemmeskærmen og bruge offline. Ingen
server, ingen byggetrin, ingen eksterne pakker.

- **Lokal mappe:** `HA-dashboard\genbrug-app` (denne mappe)
- **Planlagt live-adresse:** `https://welander071290.github.io/genfund/`
  (når den er lagt på GitHub – se afsnit 4)

---

## 1. Funktioner

| Fane | Indhold |
|---|---|
| 🏷️ **Lager** | Alle genstande med billede, status, kostpris, pris og fortjeneste. Søg, sortér og filtrér på status/kategori. "⏳ Står længe" viser varer, der har stået for længe. |
| 📊 **Økonomi** | Overskud, omsætning, forbrug, avance, afkast, salgstid og timeløn for valgt periode. Kassebeholdning ift. startbudget, bundet lager, forventet salgsværdi, månedsmål, graf måned for måned, kassebeholdning over tid, opdeling pr. kategori/salgskanal/indkøbssted, bedste handler og omsætning ift. momsgrænsen. |
| 🧾 **Udgifter** | Udgifter der ikke hører til én genstand (værktøj, standleje, kørsel, annoncer …). |
| ⚙️ **Mere** | Startbudget, månedsmål, ønsket avance, lister (kategorier, kanaler …), sikkerhedskopi, CSV-eksport til regnskab, eksempeldata. |

**En genstand har:** navn, kategori, nr. (til prisskilt), status (Købt →
Istandsættes → Til salg → Reserveret → Solgt), mål, opbevaringssted, købspris,
-dato og -sted, en liste af omkostninger, timer brugt, udbudspris, laveste pris,
salgspris, -dato, -kanal, gebyr/fragt, noter og flere billeder.

**Smarte detaljer**
- Live-regnestykke med fortjeneste, avance, afkast og timeløn.
- Prisforslag ud fra ønsket avance, 3 × kostpris og break-even.
- "📣 Del som annonce" åbner iOS-delingsarket med billeder + tekst (DBA,
  Facebook, Beskeder …).
- "Kopiér" laver en ny genstand ud fra en eksisterende (godt til sæt/serier).
- Beløb kan skrives som `1.250`, `1250` eller `99,50`.

---

## 2. Hvor gemmes data?

Alt gemmes **kun på telefonen** – aldrig på GitHub.

| Sted | Indhold |
|---|---|
| IndexedDB `genfund` → `items` | Genstande. `photos: [{id, thumb}]` – `thumb` er en lille JPEG-dataURL til listen |
| IndexedDB `genfund` → `photos` | Billeder i fuld størrelse (maks. 1600 px JPEG) `{id, itemId, blob}` |
| IndexedDB `genfund` → `expenses` | Udgifter `{id, date, text, category, amount}` |
| localStorage `genfund.settings` | Indstillinger, lister, næste nr. og dato for seneste sikkerhedskopi |

IndexedDB bruges i stedet for localStorage (som i strik-appen), fordi billeder
hurtigt ville sprænge localStorage's grænse på ca. 5 MB.

> ⚠️ **Bevar dataformatet.** Nye felter skal have en standardværdi, når gamle
> data læses (se `loadAll()` og `Object.assign({}, DEF, …)` for indstillinger).

> 💾 **Sikkerhedskopi.** Data ligger kun på telefonen. Mere → *Gem
> sikkerhedskopi* laver én JSON-fil med alt inkl. billeder, som kan gemmes i
> iCloud Drev. Appen viser datoen for seneste kopi med rødt, når den er over 30
> dage gammel.

Lageret er knyttet til adressen: `localhost:8766` og GitHub-adressen har hver
deres data. Eksempeldata, du laver lokalt, kommer derfor ikke med ud på telefonen.

---

## 3. Test lokalt

```powershell
cd "C:\Users\DKANWEL\OneDrive - ABB\Documents\VSCode projects\HA-dashboard\genbrug-app"
node serve.js 8766
```

- **På PC'en:** <http://localhost:8766/>
- **iPhone 15-forhåndsvisning:** <http://localhost:8766/iphone15.html>
- **På telefonen (samme wifi):** `http://<PC'ens IP>:8766/index.html`
  (kun http – offline-delen og "Del som annonce" med billeder virker først rigtigt via https/GitHub)

Tryk ⚙️ Mere → 🧪 *Indlæs eksempeldata* for at få 20 genstande og 8 udgifter at
lege med; *Slet alle data* rydder igen.

Service workeren er aktiv på localhost: efter en ændring viser første
genindlæsning den gamle udgave og knappen "✨ Ny version klar". Genindlæs én
gang til.

### Filer

| Fil | Formål |
|---|---|
| `index.html` | Hele appen (HTML, CSS, JavaScript) |
| `sw.js` | Service worker – offline og opdateringer. Bump `CACHE` ved ændring af ikoner/manifest/fil-listen |
| `manifest.json` | Navn og ikon på hjemmeskærmen |
| `icon-180.png`, `icon-512.png` | Ikoner (genereres af `node make-icons.js`) |
| `.nojekyll` | Får GitHub Pages til at udgive filerne uændret |
| `serve.js`, `iphone15.html` | Lokal testserver og iPhone-forhåndsvisning |

---

## 4. Læg appen på GitHub (første gang)

Samme opsætning som strik-appen, bare i et nyt repository.

1. Opret et **offentligt** repository på github.com som **welander071290**,
   fx `genfund` (uden README).
2. I denne mappe:

   ```powershell
   git init -b main
   git config user.name  welander071290
   git config user.email welander071290@users.noreply.github.com
   git remote add origin https://welander071290@github.com/welander071290/genfund.git
   git add -A
   git commit -m "Genfund: første udgave"
   git push -u origin main
   ```

3. På GitHub: **Settings → Pages** → Source = *Deploy from a branch*,
   Branch = `main` / `(root)`.
4. Efter 1–2 minutter ligger appen på
   `https://welander071290.github.io/genfund/`.
5. På iPhonen: åbn adressen i **Safari** → Del-knappen → **Føj til
   hjemmeskærm**.

Derefter er arbejdsgangen den samme som i strik-appens `UDVIKLING.md`
(afsnit 3, trin 1–8): ret → test → `git commit` → `git push` → telefonen viser
"✨ Ny version klar".

---

## 5. Idéer til senere

- Kvitteringsbillede på udgifter (dokumentation til Skat).
- Kørselsregnskab (km × statens takst) som udgift.
- Ønskeliste / "kig efter"-liste med maks. indkøbspris.
- Prisskilt/etiket med nr., navn og pris til udskrift.
- Kunde-/reservationsnoter (hvem, hvornår afhentes).
- Varsling når en vare har stået X dage uden at blive solgt.
- Fælles data mellem flere telefoner (kræver en server/cloud – fx Home Assistant eller Firebase).
