/* THE PROJECT LIST. To add something to the hub, add one entry here. Nothing else needs to change.

   name    what it's called
   lead    who to ask about it: "Beck" or "Marty"
   group   which section it goes in: "players", "staff" or "building"
           ("building" is for projects that aren't ready for everyone yet)
   about   one plain sentence on what it does
   ask     the question it answers, as a player or coach would say it (shown big on the button)
   lock    true if it needs a coach sign-in
   url     the live link
   repo    "GitHubName/repo-name" (leave out if it isn't on GitHub)
   icon    a square image in the img folder (leave out to get a letter tile)
   more    optional extra links: [{ name: "Hitting Lab", url: "https://..." }]
   player  optional: what a player sees under "I play" when the app has its own page for players
           { ask, about, url, note }

   This site is public. Don't put player names, stats, phone numbers or passwords in here. */

window.HUB_PROJECTS = [
  {
    name: "Pitching PDPs",
    ask: "What do I throw today?",
    lead: "Beck",
    group: "players",
    about: "The pitching app: today's throwing, arm prep, daily work, logs and the schedule.",
    url: "https://keeganbeckstrom-cu.github.io/Cleary-PDP-s/",
    repo: "KeeganBeckstrom-CU/Cleary-PDP-s",
    icon: "img/pdp.webp"
  },
  {
    name: "CU Lifting",
    ask: "What do I lift today?",
    lead: "Beck",
    group: "players",
    about: "The 2026-27 lifting program: every phase and every lift, with demo videos.",
    url: "https://keeganbeckstrom-cu.github.io/cleary-lifting/",
    repo: "KeeganBeckstrom-CU/cleary-lifting",
    icon: "img/lifting.webp"
  },
  {
    name: "Pitching Lab",
    ask: "How are our pitchers doing?",
    lock: true,
    lead: "Beck",
    group: "staff",
    about: "2026 staff reports, head-to-head compare, 2027 projections and dugout cards.",
    url: "https://keeganbeckstrom-cu.github.io/cleary-pitching-lab/",
    repo: "KeeganBeckstrom-CU/cleary-pitching-lab",
    icon: "img/pitching-lab.webp",
    player: {
      ask: "How am I pitching?",
      about: "Your own numbers, your fall, and the hitters we face in 2027.",
      url: "https://keeganbeckstrom-cu.github.io/cleary-pitching-lab/mine.html",
      note: "Pitchers: use your Pitching PDPs sign-in. You only see your own stats."
    },
    more: [{ name: "Hitting Lab", url: "https://keeganbeckstrom-cu.github.io/cleary-pitching-lab/hitting.html" }]
  },
  {
    name: "WHAC Baseball 2027",
    ask: "Who are we playing?",
    lead: "Beck",
    group: "staff",
    about: "The conference, team by team: player cards, scouting data and recruiting maps.",
    url: "https://keeganbeckstrom-cu.github.io/whac-baseball-2027/",
    repo: "KeeganBeckstrom-CU/whac-baseball-2027",
    icon: "img/whac.webp"
  },
  {
    name: "Great Lakes JUCO Stats",
    ask: "Who should we recruit?",
    lead: "Beck",
    group: "staff",
    about: "The recruiting board: freshman stats for JUCO programs in five states, plus commitments.",
    url: "https://keeganbeckstrom-cu.github.io/Juco-Stats/",
    repo: "KeeganBeckstrom-CU/Juco-Stats",
    icon: "img/juco.webp"
  }
];
