// De tips die op de pagina komen te staan.
// Een tip bestaat uit een commando en een uitleg in gewone taal.

const TIPS = [
  { commando: 'git status', uitleg: 'Laat zien wat er veranderd is en wat klaarstaat om te committen.' },
  { commando: 'git add .', uitleg: 'Zet alle wijzigingen klaar voor de volgende commit.' },
  { commando: 'git commit -m "..."', uitleg: 'Legt de klaargezette wijzigingen vast in de historie.' },
  { commando: 'git log --oneline', uitleg: 'Toont de historie, een commit per regel.' },
  { commando: 'git switch -c naam', uitleg: 'Maakt een nieuwe branch en stapt er meteen op over.' },
  { commando: 'git push', uitleg: 'Stuurt je commits naar GitHub.' },
];
