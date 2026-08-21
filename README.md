# Git Playground

Dit is een oefenrepository. Er staat een kleine website in (een pagina met git-tips)
en een reeks opdrachten waarmee je git leert door het te doen.

Je hoeft niets te installeren voor de website: `index.html` open je met
`open index.html` in je terminal, of door erop te dubbelklikken in Finder. Alle
opdrachten gaan over git, niet over programmeren. De stukjes code die je aanpast
zijn zo klein dat je geen JavaScript hoeft te kennen.

De opdrachten volgen een manier van werken die je op echte projecten ook
tegenkomt: werken op branches, pull requests met review, en een aparte
releasebranch. Lees daarom eerst de spelregels hieronder.

## Wat je aan het eind kunt

- Een repository van iemand anders forken en op je eigen computer zetten
- Wijzigingen vastleggen in commits en die naar GitHub sturen
- Werken met branches volgens onze naamgeving
- Een pull request openen, feedback krijgen en die verwerken
- Branches samenvoegen (mergen)
- Je branch bijwerken met een rebase
- Een merge conflict oplossen zonder in paniek te raken
- Iets terugdraaien wat je fout hebt gedaan
- Aan twee dingen tegelijk werken met een worktree
- Een release maken en die taggen

## Hoe de opdrachten werken

Elke opdracht heeft dezelfde opbouw:

- **Wat je leert**: waar de opdracht over gaat
- **Doen**: de stappen, van boven naar beneden
- **Klaar als**: hoe je zelf kunt controleren dat het gelukt is

Doe de opdrachten in volgorde. Ze bouwen op elkaar voort. Sla vooral opdracht 1
niet over, want daar zet je alles klaar.

Tekst tussen punthaken zoals `<jouw-naam>` vervang je door je eigen waarde. De
punthaken typ je niet mee.

---

## Spelregels in deze repo

Deze repo werkt met een paar afspraken over branches, commits en pull requests.
Ze zijn niet verzonnen voor deze cursus: zo werken veel teams, dus je komt ze op
een echt project weer tegen. Houd je er vanaf opdracht 1 aan.

### Taal: alles wat je in git of GitHub typt, is Engels

Branchnamen, commitboodschappen, titels en beschrijvingen van pull requests en
reviewcommentaar schrijf je in het Engels. De opdrachten en de website zijn
Nederlands, want dat is geen git.

### Branches en naamgeving

Al het werk begint op een branch vanaf `develop`. Dat is ook de branch die je
krijgt als je de repo cloont. Rechtstreeks op `develop` of `main` committen doe je
niet.

- Nieuwe functionaliteit: `feature/<ticketnummer>`, bijvoorbeeld `feature/GIT-1`
- Reparaties: `hotfix/<korte-beschrijving>`, bijvoorbeeld `hotfix/fix-broken-total`

Dat ticketnummer komt normaal uit de issue tracker van het project. Die hebben we
hier niet, dus de opdrachten geven je een verzonnen nummer: `GIT-1`, `GIT-2`, en
zo verder.

`main` is de releasebranch: wat daar staat, is wat er live staat. In sommige
projecten heet die branch `master`.

### Commits

Kleine commits met een duidelijke boodschap. Merge je een pull request, kies dan
**Create a merge commit** en niet "Squash and merge". Zo kun je later terugzien
hoe de oplossing stap voor stap is ontstaan.

### Conflicten en rebasen

Een conflict in jouw branch los jij op, niet de reviewer. Voordat je merget, zet je
je branch bovenop de laatste stand van `develop` met een rebase. Daarmee blijft de
historie een rechte lijn. In opdracht 9 leer je beide manieren: eerst met een
merge, zodat je snapt wat er gebeurt, en daarna met een rebase.

### Pull requests

- Een pull request is een verzoek om review, geen verzoek om mee te debuggen. Je
  opent hem als je zelf denkt dat het klaar en getest is.
- Ben je nog niet klaar en wil je alleen weten of je de goede richting op gaat,
  zet hem dan op **Draft**.
- Schrijf in de beschrijving wat je veranderd hebt, waarom, en hoe de reviewer het
  kan controleren.
- Elke pull request heeft minstens één reviewer nodig. Bij een ingrijpende of
  risicovolle wijziging vraag je er twee.

### Reviewen

- Begin je aan een review, zet jezelf er dan als reviewer bij, zodat de eigenaar
  weet wie ernaar kijkt.
- Commentaar gaat over de code, niet over de persoon. Stel een suggestie als vraag
  of als opmerking over de code: "Would it be clearer to move this check into its
  own function?" werkt beter dan "Why did you write it like this?".
- Sluit geen discussie die iemand anders begonnen is. Degene die het commentaar
  schreef, bekijkt je wijziging en klikt zelf op **Resolve conversation**.

## Woordenlijst

Lees dit een keer door. Je hoeft het niet uit je hoofd te kennen, je komt alle
begrippen in de opdrachten weer tegen.

| Begrip | Wat het is |
| --- | --- |
| repository (repo) | Een projectmap waarvan git de historie bijhoudt |
| commit | Een vastgelegde wijziging, met een boodschap erbij wat je deed en waarom |
| historie | Alle commits achter elkaar, de tijdlijn van het project |
| branch | Een aparte lijn in de historie waar je kunt werken zonder anderen te storen |
| `develop` | De branch waar al het werk vandaan komt en weer in samenkomt |
| `main` | De releasebranch, wat daar staat is wat er live staat |
| remote | Een kopie van de repo die ergens anders staat, bijvoorbeeld op GitHub |
| `origin` | De standaardnaam voor jouw eigen kopie op GitHub |
| `upstream` | De naam die wij geven aan de originele repo van iemand anders |
| fork | Je eigen kopie van de repo van iemand anders, op GitHub |
| clone | De kopie van een repo op je eigen computer |
| staging area | Het wachtrijtje van wijzigingen die in de volgende commit komen |
| pull request (PR) | Het verzoek om jouw branch samen te voegen met een andere branch |
| review | Iemand anders leest je pull request en geeft commentaar |
| merge | Twee branches samenvoegen |
| conflict | Git kan niet zelf kiezen omdat twee branches dezelfde regel wijzigden |
| rebase | Je commits opnieuw bovenop een andere branch zetten, zodat de historie recht blijft |
| worktree | Een tweede map op dezelfde repo, met een andere branch erin |
| tag | Een naam die je aan een commit hangt, bijvoorbeeld een versienummer |

---

## Opdracht 0: Voorbereiding

**Wat je leert**: git installeren en vertellen wie je bent.

Deze cursus gaat uit van een Mac. Je terminal open je met `cmd + spatie`, dan
`Terminal` typen en `Enter`. Alle commando's uit deze README typ je daar.

**Doen**

1. Controleer of git al op je computer staat:

   ```bash
   git --version
   ```

   Op een Mac zit git in de Xcode Command Line Tools. Heb je die nog niet, dan
   opent macOS een venster dat aanbiedt ze te installeren. Doe dat en probeer het
   commando daarna opnieuw. Je hebt minimaal versie 2.23 nodig, want daarvoor
   bestonden `git switch` en `git restore` nog niet. Is je versie ouder en heb je
   Homebrew, werk git dan bij:

   ```bash
   brew install git
   ```

2. Vertel git wie je bent. Dit komt in elke commit die je maakt te staan:

   ```bash
   git config --global user.name "Jouw Naam"
   git config --global user.email "jouw@email.nl"
   ```

3. Stel Zed in als de editor die git opent als hij je om tekst vraagt.

   Installeer Zed via [zed.dev](https://zed.dev), of met Homebrew:

   ```bash
   brew install --cask zed
   ```

   Zorg daarna dat het `zed` commando in je terminal bestaat. Dat gaat niet
   automatisch: open Zed, open het command palette met `cmd + shift + p`, typ
   `install cli` en kies **cli: install cli binary**. Controleer of het gelukt is:

   ```bash
   which zed
   ```

   Krijg je een pad te zien, vertel git dan dat hij Zed moet gebruiken:

   ```bash
   git config --global core.editor "zed --wait"
   ```

   Het stukje `--wait` is belangrijk: daarmee wacht git tot jij het tabblad in Zed
   sluit. Zonder deze instelling opent git de standaardeditor vim. Kom je daar per
   ongeluk toch in terecht, dan kom je eruit met `Escape`, dan `:wq` en `Enter`.

4. Zorg dat je een account hebt op [github.com](https://github.com) en dat je
   vanaf je terminal bij GitHub kunt. De makkelijkste manier is de GitHub CLI:

   ```bash
   brew install gh
   gh auth login
   ```

   Heb je geen Homebrew, download `gh` dan via
   [cli.github.com](https://cli.github.com). Kies bij het inloggen `GitHub.com`,
   dan `SSH`, en volg de stappen in je browser.

5. Twee dingen die op een Mac makkelijk in de weg zitten:

   - Bestanden die met een punt beginnen, zoals `.gitignore`, verstopt Finder.
     Met `cmd + shift + .` maak je ze zichtbaar.
   - `open .` opent de map waar je in je terminal staat in Finder, en
     `open index.html` opent een bestand in het programma dat erbij hoort.

**Klaar als** `git config --global --list` jouw naam, jouw e-mailadres en
`zed --wait` laat zien.

---

## Opdracht 1: Forken en clonen

**Wat je leert**: het verschil tussen de originele repo, jouw kopie op GitHub en
de kopie op je computer.

Je mag niet zomaar in de repo van iemand anders schrijven. Daarom maak je eerst
een fork: je eigen kopie op GitHub, waar je alles mag. Die fork zet je daarna op
je computer met clone.

**Doen**

1. Ga naar [github.com/e11en/git-playground](https://github.com/e11en/git-playground)
   en klik rechtsboven op **Fork**, en daarna op **Create fork**. Je komt nu uit op
   `github.com/<jouw-github-naam>/git-playground`. Dat is jouw fork.

2. Zet die fork op je computer. Ga naar de map waar je je projecten bewaart, of
   maak er een aan:

   ```bash
   mkdir -p ~/Projects
   cd ~/Projects
   git clone git@github.com:<jouw-github-naam>/git-playground.git
   cd git-playground
   ```

   Met `pwd` zie je altijd waar je bent. Je staat nu in
   `~/Projects/git-playground`.

3. Kijk op welke branch je bent uitgekomen:

   ```bash
   git status
   ```

   Er staat `On branch develop`. Dat is geen toeval: `develop` is de branch waar
   al het werk vandaan komt, dus die krijg je bij het clonen.

4. Kijk welke remotes je hebt:

   ```bash
   git remote -v
   ```

   Je ziet twee regels met `origin`. Dat is jouw fork op GitHub.

5. Voeg de originele repo toe als tweede remote, zodat je later updates van de
   docent kunt ophalen:

   ```bash
   git remote add upstream https://github.com/e11en/git-playground.git
   git remote -v
   ```

**Klaar als** `git remote -v` vier regels toont: twee voor `origin` en twee voor
`upstream`, en `git status` zegt dat je op `develop` staat.

---

## Opdracht 2: Rondkijken

**Wat je leert**: de historie lezen en zien wat er in een commit zit.

**Doen**

1. Bekijk de historie, een commit per regel:

   ```bash
   git log --oneline
   ```

2. Bekijk hem als tekening, met alle branches erbij:

   ```bash
   git log --oneline --graph --all
   ```

3. Kijk in een commit. Kopieer een van de codes van zeven tekens uit de vorige
   stap (dat is de commit hash) en doe:

   ```bash
   git show <hash>
   ```

   Regels met een `+` ervoor zijn toegevoegd, regels met een `-` zijn verwijderd.

4. Vraag git of er nog losse wijzigingen zijn:

   ```bash
   git status
   ```

5. Bekijk de pagina waar het in deze repo om gaat:

   ```bash
   open index.html
   ```

**Klaar als** je kunt vertellen hoeveel commits er in deze repo zitten en wat er
in de laatste commit is veranderd.

---

## Opdracht 3: Je eerste branch en commit

**Wat je leert**: een branch maken volgens onze naamgeving, een wijziging
vastleggen en naar GitHub sturen.

Je werkt nooit rechtstreeks in `develop`. Voor elke wijziging maak je een branch.
Zo blijft `develop` altijd werkend en kun je meerdere dingen naast elkaar hebben
lopen.

Je ticket voor deze opdracht is `GIT-1`. Volgens de spelregels wordt je
branchnaam daarmee `feature/GIT-1`.

**Doen**

1. Zorg dat je op `develop` staat en maak daar je branch vanaf:

   ```bash
   git switch develop
   git switch -c feature/GIT-1
   ```

2. Controleer waar je bent:

   ```bash
   git status
   ```

   De eerste regel zegt nu `On branch feature/GIT-1`.

3. Open `deelnemers.md` in je editor en voeg onderaan de tabel een regel toe met
   je eigen naam, de datum van vandaag en je favoriete git commando (dat mag er
   ook een zijn die je vandaag pas leerde).

4. Vraag git wat je veranderd hebt:

   ```bash
   git status
   git diff
   ```

5. Zet de wijziging klaar voor de commit en kijk wat er verandert in `git status`:

   ```bash
   git add deelnemers.md
   git status
   ```

   `git diff` is nu leeg, want die laat alleen wijzigingen zien die nog niet
   klaarstaan. Gebruik `git diff --staged` om te zien wat er wel klaarstaat.

6. Leg de wijziging vast:

   ```bash
   git commit -m "GIT-1 Add <jouw-naam> to participants"
   ```

   Let op drie dingen. De boodschap is Engels, want dat is de afspraak. Hij
   begint met het ticketnummer, zodat je later kunt terugvinden waar een
   wijziging vandaan kwam. En hij staat in de gebiedende wijs en beschrijft wat de
   commit doet: "Add ...", "Fix ...", "Remove ...". Niet "changes" of "wijziging".

7. Bekijk je commit in de historie:

   ```bash
   git log --oneline
   ```

8. Stuur je branch naar jouw fork op GitHub:

   ```bash
   git push -u origin feature/GIT-1
   ```

   De `-u` heb je alleen de eerste keer per branch nodig. Daarna volstaat
   `git push`.

**Klaar als** je op GitHub in jouw fork onder **branches** de branch
`feature/GIT-1` ziet staan, met jouw commit erin.

---

## Opdracht 4: Je eerste pull request

**Wat je leert**: vragen of jouw wijziging in de originele repo mag.

Denk aan de spelregel: een pull request is een verzoek om review, geen verzoek om
mee te debuggen. Je opent hem pas als je zelf denkt dat het klaar is. Ben je nog
niet klaar en wil je alleen weten of je de goede richting op gaat, dan zet je hem
op **Draft**.

**Doen**

1. Ga naar jouw fork op GitHub. Er staat nu een gele balk met je branch en een
   knop **Compare & pull request**. Klik die aan. Zie je hem niet, ga dan naar het
   tabblad **Pull requests** en klik op **New pull request**.

2. Controleer bovenaan de vier keuzes. Ze moeten zo staan:

   - base repository: `e11en/git-playground`, base: `develop`
   - head repository: `<jouw-github-naam>/git-playground`, compare: `feature/GIT-1`

   Je vraagt dus: neem mijn branch op in de `develop` van het origineel. Staat er
   `main` als base, zet dat dan om naar `develop`.

3. Geef de pull request een titel in het Engels die zegt wat je gedaan hebt, met
   het ticketnummer ervoor: `GIT-1 Add <jouw-naam> to participants`.

4. Schrijf in de beschrijving, ook in het Engels, twee of drie regels: wat heb je
   veranderd, waarom, en hoe kan de reviewer het controleren. De reviewer moet dat
   kunnen lezen zonder jou iets te hoeven vragen.

5. Scroll naar beneden en bekijk het tabblad **Files changed**. Dit is precies wat
   de reviewer gaat zien. Staat er iets in wat er niet hoort, dan is dit het moment
   om dat te merken.

6. Klik op **Create pull request**.

7. Vraag rechts bij **Reviewers** om een review van `e11en`. Kun je daar niets
   kiezen, laat dan een reactie achter in de pull request met de tekst
   `@e11en could you review this?`.

**Klaar als** je pull request open staat in `e11en/git-playground`, naar `develop`
gaat, en er een reviewer aan gevraagd is.

---

## Opdracht 5: Een review verwerken

**Wat je leert**: commentaar op je werk verwerken en je pull request bijwerken.

De reviewer zet commentaar bij specifieke regels en vraagt om aanpassingen. Dat is
normaal en het hoort bij het werk. Volgens de spelregels gaat commentaar over de
code en niet over jou, dus lees het ook zo.

**Doen**

1. Lees het commentaar in het tabblad **Files changed** van je pull request.

2. Werk in dezelfde branch verder. Sta je nog op je branch (`git status` vertelt
   het je), dan hoef je niets te doen. Ben je overgestapt, ga terug:

   ```bash
   git switch feature/GIT-1
   ```

3. Pas aan wat er gevraagd wordt, en leg dat vast als nieuwe commit:

   ```bash
   git add .
   git commit -m "GIT-1 Process review feedback"
   git push
   ```

4. Ga terug naar je pull request in je browser. Je nieuwe commit staat er al in.
   Een pull request verwijst naar een branch, dus alles wat je naar die branch
   pusht komt er automatisch bij. Je hoeft geen nieuwe pull request te maken.

5. Reageer in het Engels onder elk stukje commentaar dat je verwerkt hebt, zodat
   de reviewer weet wat je gedaan hebt. Klik **niet** zelf op **Resolve
   conversation**: dat doet degene die het commentaar geschreven heeft, nadat hij
   je wijziging heeft bekeken. Dat is een spelregel.

6. Vraag daarna opnieuw een review aan met het rondje met pijltjes naast de naam
   van de reviewer.

**Klaar als** je pull request goedgekeurd is (**Approved**).

---

## Opdracht 6: Je fork bijwerken

**Wat je leert**: wijzigingen ophalen die in de originele repo zijn gekomen.

De docent merget jouw pull request. Daarmee staat jouw wijziging in het origineel,
maar nog niet in jouw fork of op jouw computer. Die moet je bijwerken.

**Doen**

1. Stap terug naar `develop`:

   ```bash
   git switch develop
   ```

2. Haal alles op wat er in het origineel gebeurd is en voeg het samen met je
   eigen `develop`:

   ```bash
   git fetch upstream
   git merge upstream/develop
   ```

   `fetch` haalt op maar verandert nog niets in je bestanden. `merge` voegt het
   daarna daadwerkelijk toe. Zie je de melding `Fast-forward`, dan had jouw
   `develop` niets eigen en heeft git hem simpelweg vooruitgeschoven.

3. Zet je bijgewerkte `develop` ook op je eigen fork:

   ```bash
   git push origin develop
   ```

4. Je branch is niet meer nodig. Ruim hem op, eerst op je computer en dan op
   GitHub:

   ```bash
   git branch -d feature/GIT-1
   git push origin --delete feature/GIT-1
   ```

**Klaar als** `git log --oneline` op je `develop` jouw commit toont en
`git branch` alleen nog `develop` en eventueel `main` laat zien.

---

## Opdracht 7: Een bug oplossen en zelf mergen

**Wat je leert**: de hele cyclus zelfstandig doorlopen, inclusief het mergen van
een pull request. Dat kan hier, want deze pull request gaat naar jouw eigen fork.

Er zit een fout in de pagina. Open `index.html` in je browser: de kop zegt dat er
zes tips zijn, maar er staan er vijf in de lijst. De laatste valt weg.

Dit is geen nieuwe functionaliteit maar een reparatie, dus volgens de spelregels
krijgt de branch geen ticketnummer maar een beschrijvende naam met `hotfix/`
ervoor.

**Doen**

1. Maak de branch vanaf `develop`:

   ```bash
   git switch develop
   git switch -c hotfix/fix-missing-last-tip
   ```

2. Zoek de fout in `src/app.js` en herstel hem.

   <details>
   <summary>Hint</summary>

   Kijk naar de regel die begint met `for`. Waar stopt de lus, en welke tip komt
   daardoor nooit aan de beurt?
   </details>

3. Controleer je oplossing: ververs de pagina in je browser met `cmd + R`. De
   lijst toont nu zes tips.

4. Leg vast en push:

   ```bash
   git add src/app.js
   git commit -m "Show all tips instead of skipping the last one"
   git push -u origin hotfix/fix-missing-last-tip
   ```

5. Maak op GitHub een pull request, maar nu binnen je eigen fork:

   - base repository: `<jouw-github-naam>/git-playground`, base: `develop`
   - compare: `hotfix/fix-missing-last-tip`

   Let op: GitHub zet standaard `e11en/git-playground` als base repository. Klik
   daarop en kies jouw eigen fork.

6. Beschrijf in de pull request wat er kapot was, wat de oorzaak was en hoe je het
   hebt getest. Dat laatste is precies waar de spelregels om vragen: de reviewer
   moet kunnen nagaan of het echt werkt.

7. Bekijk je eigen pull request bij **Files changed** en lees hem na alsof je een
   ander reviewt.

8. Klopt alles, klik dan op **Merge pull request**. Let op de keuze in dat menu:
   je kiest **Create a merge commit**, niet "Squash and merge", want wij squashen
   niet. Bevestig met **Confirm merge** en klik daarna op **Delete branch**.

9. Haal de merge op naar je computer en ruim je lokale branch op:

   ```bash
   git switch develop
   git pull
   git branch -d hotfix/fix-missing-last-tip
   ```

**Klaar als** de bug weg is in de `develop` van je fork en
`git log --oneline --graph` laat zien dat je branch is samengevoegd.

---

## Opdracht 8: Mergen zonder GitHub

**Wat je leert**: dat mergen gewoon een git commando is, en dat de knop op GitHub
daar alleen een jasje om is.

Je ticket is `GIT-2`.

**Doen**

1. Maak een branch:

   ```bash
   git switch develop
   git switch -c feature/GIT-2
   ```

2. Voeg in `src/tips.js` onderaan de lijst een tip toe die jij vandaag geleerd
   hebt. Neem het formaat van de andere regels over, inclusief de komma aan het
   eind.

3. Ververs de pagina in je browser met `cmd + R`. Staat je tip erbij en klopt de
   teller?

4. Leg vast:

   ```bash
   git commit -am "GIT-2 Add tip about <commando>"
   ```

   `-am` is een afkorting: `-a` neemt alle gewijzigde bestanden mee die git al
   kent, `-m` geeft de boodschap mee. Handig, maar kijk altijd eerst met
   `git status` wat je meeneemt. Nieuwe bestanden pakt `-a` niet mee.

5. Ga naar `develop` en voeg je branch samen:

   ```bash
   git switch develop
   git merge feature/GIT-2
   ```

6. Bekijk het resultaat en ruim op:

   ```bash
   git log --oneline --graph
   git branch -d feature/GIT-2
   git push
   ```

**Klaar als** je tip in `develop` staat en de branch `feature/GIT-2` weg is.

---

## Opdracht 9: Een merge conflict oplossen

**Wat je leert**: wat een conflict is, hoe het eruitziet en hoe je het oplost. Eerst
met een merge, daarna met een rebase, want dat laatste is de afspraak hier.

Een conflict krijg je als twee branches dezelfde regel anders wijzigen. Git kan
dan niet kiezen en vraagt jou om het te doen. Hier maken we er zelf een.

### Deel A: het conflict zien en oplossen met een merge

1. Maak vanaf `develop` een branch en zet de accentkleur op blauw. In `style.css`
   staat bovenaan `--accent: #f7931a;`. Maak daar `#2f6fed` van.

   ```bash
   git switch develop
   git switch -c feature/GIT-3-blue
   # pas nu style.css aan in je editor, en leg het daarna vast
   git commit -am "GIT-3 Change accent colour to blue"
   ```

2. Ga terug naar `develop` en maak een tweede branch die dezelfde regel op groen
   zet, `#1f9d55`:

   ```bash
   git switch develop
   git switch -c feature/GIT-4-green
   # pas style.css opnieuw aan, nu naar groen, en leg het vast
   git commit -am "GIT-4 Change accent colour to green"
   ```

3. Merge nu eerst blauw in `develop`. Dit gaat goed:

   ```bash
   git switch develop
   git merge feature/GIT-3-blue
   ```

4. Merge daarna groen. Dit gaat mis, en dat is de bedoeling:

   ```bash
   git merge feature/GIT-4-green
   ```

   Je krijgt `CONFLICT (content): Merge conflict in style.css`.

5. Vraag git wat er aan de hand is:

   ```bash
   git status
   ```

   Onder `Unmerged paths` staat `style.css`.

6. Open `style.css`. Git heeft er markeringen in gezet:

   ```
   <<<<<<< HEAD
     --accent: #2f6fed;
   =======
     --accent: #1f9d55;
   >>>>>>> feature/GIT-4-green
   ```

   Boven de `=======` staat wat er nu in `develop` staat (blauw), eronder wat de
   andere branch wil (groen).

7. Los het op: kies een van de twee kleuren en laat er precies één regel staan.
   Verwijder de drie markeringsregels helemaal, dus `<<<<<<< HEAD`, `=======` en
   `>>>>>>> feature/GIT-4-green`. Er mag geen enkel punthaakje overblijven.

8. Vertel git dat je klaar bent en rond de merge af:

   ```bash
   git add style.css
   git commit -m "Merge feature/GIT-4-green and keep one accent colour"
   ```

9. Bekijk wat er gebeurd is:

   ```bash
   git log --oneline --graph
   ```

   Je ziet nu een splitsing die weer samenkomt. Die laatste commit is een merge
   commit: een commit met twee ouders.

<details>
<summary>Loopt het uit de hand?</summary>

Zolang je de merge niet hebt afgerond, kun je altijd terug naar de situatie van
voor de merge:

```bash
git merge --abort
```

Dan is er niets gebeurd en kun je het opnieuw proberen.
</details>

### Deel B: hetzelfde met een rebase, zoals het hier hoort

Een rebase zet jouw commits opnieuw bovenop de laatste stand van `develop`, alsof
je er vanaf nu aan begonnen was. Daardoor krijg je geen splitsing in de historie,
en dus ook geen merge commit.

1. Maak nog een branch die dezelfde regel aanpast, nu naar paars, `#7b3fe4`:

   ```bash
   git switch develop
   git switch -c feature/GIT-5-purple
   # pas style.css aan naar paars en leg het vast
   git commit -am "GIT-5 Change accent colour to purple"
   ```

2. Zorg dat `develop` intussen iets nieuws heeft, zodat je branch achterloopt:

   ```bash
   git switch develop
   # zet de accentkleur in style.css op oranje: #f7931a
   git commit -am "Restore the original accent colour"
   ```

   Hier commit je één keer rechtstreeks op `develop`, en dat mag volgens de
   spelregels niet. We doen het nu toch, om na te doen dat een collega iets in
   `develop` heeft gezet terwijl jij aan je branch werkte. Dat is precies de
   situatie waarin je moet rebasen.

3. Ga naar je branch en rebase hem op `develop`:

   ```bash
   git switch feature/GIT-5-purple
   git rebase develop
   ```

   Je krijgt weer een conflict, maar nu tijdens de rebase. De melding eindigt met
   `could not apply ...`.

4. Open `style.css`. De markeringen zien er anders uit dan in deel A:

   ```
   <<<<<<< HEAD
     --accent: #f7931a;
   =======
     --accent: #7b3fe4;
   >>>>>>> b604cc0 (GIT-5 Change accent colour to purple)
   ```

   Let op welke kant welke is, want ze staan omgedraaid ten opzichte van deel A.
   Boven de `=======` staat `develop`, de branch waar je bovenop gaat zitten.
   Eronder staat jouw eigen commit, met de hash en de commitboodschap erachter in
   plaats van een branchnaam.

   Houd hier jouw eigen kleur aan, dus paars. Kies je de kleur van `develop`, dan
   verandert jouw commit niets meer en laat git hem stilletjes weg. Je commit is
   dan verdwenen uit de historie, terwijl git nog wel `Successfully rebased`
   meldt.

5. Rond de rebase af:

   ```bash
   git add style.css
   git rebase --continue
   ```

   Git opent je editor voor de commitboodschap. Laat hem staan of pas hem aan,
   sluit het tabblad in Zed, en de rebase gaat verder.

6. Kijk naar het verschil met deel A:

   ```bash
   git log --oneline --graph
   ```

   Je commit zit nu bovenop `develop` in één rechte lijn. Geen splitsing, geen
   merge commit.

7. Nu is de merge naar `develop` een fast-forward, zonder conflict:

   ```bash
   git switch develop
   git merge feature/GIT-5-purple
   ```

8. Ruim de branches op:

   ```bash
   git branch -d feature/GIT-3-blue
   git branch -d feature/GIT-4-green
   git branch -d feature/GIT-5-purple
   git push
   ```

<details>
<summary>Loopt de rebase uit de hand?</summary>

```bash
git rebase --abort
```

Dan staat je branch weer precies zoals hij was voordat je begon.
</details>

**Klaar als** er in `style.css` één `--accent` regel staat zonder markeringen,
`git status` zegt `nothing to commit, working tree clean`, en je in
`git log --oneline --graph` het verschil ziet tussen de merge uit deel A en de
rebase uit deel B.

---

## Opdracht 10: Iets terugdraaien

**Wat je leert**: de drie manieren om een fout te herstellen, en wanneer je welke
gebruikt.

Deze opdracht doe je op `develop`, zodat je je op het terugdraaien kunt
concentreren. Op je werk zou je hiervoor een branch maken, want daar commit je
niet rechtstreeks op `develop`.

**Doen**

1. Nog niet vastgelegd, weg ermee. Zet in `src/tips.js` iets neer wat er niet
   hoort, bijvoorbeeld een regel `dit is onzin`. Kijk dan wat git ervan zegt en
   gooi het weg:

   ```bash
   git status
   git restore src/tips.js
   git status
   ```

   Let op: `restore` gooit je wijziging echt weg. Dat kun je niet ongedaan maken.

2. Wel vastgelegd, maar nog niet gepusht. Maak een commit met een boodschap die
   niet klopt en verbeter hem daarna:

   ```bash
   git commit --allow-empty -m "This message is wrong"
   git log --oneline
   git commit --amend -m "Fix commit message as an exercise"
   git log --oneline
   ```

   `--amend` vervangt de laatste commit. Gebruik dit alleen zolang je nog niet
   gepusht hebt, want je verandert de historie.

3. Al gepusht, dan draai je hem terug met een nieuwe commit. Verander de
   achtergrondkleur in `style.css` naar iets lelijks, leg dat vast en push het:

   ```bash
   # verander eerst --achtergrond in style.css
   git commit -am "Change background colour"
   git push
   ```

   Draai het daarna terug:

   ```bash
   git log --oneline
   git revert <hash-van-die-commit>
   git push
   ```

   `revert` verwijdert de commit niet, maar zet er een nieuwe commit boven die het
   tegenovergestelde doet. Daarmee blijft de historie eerlijk: je kunt zien dat het
   gebeurd is en dat het is teruggedraaid. Dat is precies wat je wil op een branch
   waar anderen ook op werken.

**Klaar als** je in `git log --oneline` een revert commit ziet en de achtergrond
in de browser weer normaal is.

---

## Opdracht 11: Aan twee dingen tegelijk werken met een worktree

**Wat je leert**: een tweede map openen op dezelfde repo, zodat je op twee
branches tegelijk kunt werken.

Tot nu toe stapte je met `git switch` heen en weer tussen branches. Daarbij
verandert de inhoud van je map steeds, en je kunt niets half openstaan hebben. Een
worktree lost dat op: je krijgt een tweede map naast je project, met dezelfde repo
maar een andere branch. In beide mappen kun je tegelijk werken.

Claude Code gebruikt dit om aan iets te werken zonder jouw map te veranderen. Kom
je zo'n map tegen, dan weet je nu wat het is.

Je ticket is `GIT-6`.

**Doen**

1. Zorg dat je op `develop` staat en dat alles is vastgelegd:

   ```bash
   git switch develop
   git status
   ```

2. Maak een tweede map met een nieuwe branch erin:

   ```bash
   git worktree add -b feature/GIT-6 ../git-playground-GIT-6
   ```

   Naast je projectmap staat nu `git-playground-GIT-6`. Dezelfde repo, maar de
   branch `feature/GIT-6`.

3. Kijk wat je hebt:

   ```bash
   git worktree list
   ```

   Achter elk pad staat de branch die daar uitgecheckt is.

4. Ga naar de nieuwe map en werk daar. Voeg in `src/tips.js` een tip toe over
   `git worktree`:

   ```bash
   cd ../git-playground-GIT-6
   git status
   ```

   Let op de eerste regel van `git status`: hier zit je op `feature/GIT-6`,
   terwijl je in je andere map nog steeds op `develop` staat.

5. Leg de wijziging vast:

   ```bash
   git commit -am "GIT-6 Add tip about git worktree"
   ```

6. Probeer nu iets wat niet mag, zodat je de foutmelding een keer gezien hebt:

   ```bash
   git worktree add ../git-playground-nog-een develop
   ```

   Dit weigert git: `develop` is al in gebruik in je andere worktree. Eenzelfde
   branch kan maar op één plek tegelijk uitgecheckt staan.

7. Ga terug naar je gewone map en voeg de branch samen:

   ```bash
   cd ../git-playground
   git merge feature/GIT-6
   git push
   ```

8. Ruim de worktree op. Alleen de map weggooien is niet genoeg, git houdt er
   administratie over bij:

   ```bash
   git worktree remove ../git-playground-GIT-6
   git worktree list
   git branch -d feature/GIT-6
   ```

**Klaar als** `git worktree list` alleen je eigen projectmap nog toont en je tip
over worktrees in `develop` staat.

---

## Opdracht 12: Een release maken

**Wat je leert**: hoe het werk uit `develop` naar de releasebranch gaat en een
versienummer krijgt.

Tot nu toe kwam alles in `develop` terecht. Bij ons gaat een release van `develop`
naar de releasebranch, en die commit krijgt een tag met een versienummer. Zo weet
je later precies welke code er live stond.

Hier heet die branch `main`, in sommige projecten heet hij `master`. Verder werkt
het hetzelfde. Tags gebruiken
[semantic versioning](https://semver.org): `1.2.3`, waarbij het eerste getal
verandert bij grote wijzigingen, het tweede bij nieuwe functionaliteit en het
derde bij reparaties.

**Doen**

1. Kijk hoe ver `main` achterloopt op `develop`:

   ```bash
   git switch main
   git log --oneline main..develop
   ```

   Elke regel die je hier ziet, gaat straks live.

2. Merge `develop` in `main`:

   ```bash
   git merge develop
   ```

3. Zet een tag op de release. Wij gebruiken een tag met een boodschap (dat heet
   een annotated tag), en in die boodschap hoort het ticketnummer:

   ```bash
   git tag -a v1.0.0 -m "GIT-1 First release of the git playground"
   ```

4. Bekijk je tag:

   ```bash
   git tag
   git show v1.0.0
   ```

5. Stuur de branch en de tag naar GitHub. Let op: tags gaan niet mee met een
   gewone `git push`, die moet je apart meesturen:

   ```bash
   git push origin main
   git push origin v1.0.0
   ```

6. Kijk op GitHub bij **Tags** in je fork. Daar staat `v1.0.0` nu.

7. Ga terug naar `develop`, want daar werk je verder:

   ```bash
   git switch develop
   ```

**Klaar als** `git log --oneline main..develop` niets meer teruggeeft en de tag
`v1.0.0` op GitHub in jouw fork staat.

---

## Opdracht 13: Vrije eindopdracht

**Wat je leert**: alles bij elkaar, zonder stappenplan.

Kies iets uit wat je aan de pagina wil verbeteren. Ideeën: de tips sorteren op
alfabet, een kopje met een korte uitleg toevoegen, de lijst afwisselend van kleur
maken, een tip weghalen die je onduidelijk vindt.

Je ticket is `GIT-7`. Houd je aan alle spelregels: branch vanaf `develop` met de
juiste naam, kleine commits met Engelse boodschappen met het ticketnummer ervoor,
en een pull request naar `e11en/git-playground` met een beschrijving waar de
reviewer geen vragen meer bij heeft. Loopt `develop` intussen op je voor, rebase
je branch dan voordat je om een review vraagt.

**Klaar als** de pull request open staat en je zelf tevreden bent over de historie
in `git log --oneline --graph`.

---

## Bonus

Heb je alles gehad en wil je verder, zoek deze dan eens op:

- `git stash` en `git stash pop`: wijzigingen tijdelijk wegzetten om iets anders te doen
- `git blame <bestand>`: per regel zien wie het heeft geschreven en in welke commit
- `git cherry-pick <hash>`: een losse commit van een andere branch overnemen
- `git rebase -i`: commits samenvoegen, herschrijven of van volgorde wisselen
- `git bisect`: de commit vinden waarin een bug is ontstaan

## Spiekbriefje

```bash
# Waar ben ik en wat is er veranderd
git status
git diff                     # nog niet klaargezet
git diff --staged            # wel klaargezet
git log --oneline --graph --all

# Wijzigingen vastleggen
git add <bestand>            # of: git add .
git commit -m "GIT-123 Message in English"
git commit -am "..."         # add en commit in een keer, alleen bekende bestanden

# Branches
git branch                   # welke branches heb ik
git switch <branch>          # overstappen
git switch -c feature/GIT-123 # maken en overstappen
git branch -d <branch>       # verwijderen

# Uitwisselen met GitHub
git push -u origin <branch>  # eerste keer voor een branch
git push
git pull                     # ophalen en samenvoegen vanaf origin
git fetch upstream           # ophalen van het origineel, zonder samenvoegen
git merge upstream/develop   # daarna samenvoegen

# Samenvoegen en bijwerken
git merge <branch>
git merge --abort            # stoppen zolang de merge niet afgerond is
git rebase develop           # je branch bovenop develop zetten
git rebase --continue        # verder na het oplossen van een conflict
git rebase --abort           # stoppen en alles terugzetten

# Twee branches tegelijk
git worktree add -b <branch> <pad>
git worktree list
git worktree remove <pad>

# Releasen
git tag -a v1.0.0 -m "GIT-123 Message"
git push origin v1.0.0

# Terugdraaien
git restore <bestand>        # wijziging weggooien, nog niet vastgelegd
git commit --amend           # laatste commit aanpassen, alleen als nog niet gepusht
git revert <hash>            # een gepushte commit terugdraaien met een nieuwe commit
```
