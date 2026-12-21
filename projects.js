/* THE PROJECT LIST. To add something to the hub, add one entry here. Nothing else needs to change.

   name    what it's called
   lead    who to ask about it: "Beck" or "Marty"
   group   which section it goes in: "players", "staff" or "building"
           ("building" is for projects that aren't ready for everyone yet)
   about   one plain sentence on what it does
   url     the live link
   repo    "GitHubName/repo-name" (leave out if it isn't on GitHub)
   icon    a square image in the img folder (leave out to get a letter tile)
   more    optional extra links: [{ name: "Hitting Lab", url: "https://..." }]

   This site is public. Don't put player names, stats, phone numbers or passwords in here. */

window.HUB_PROJECTS = [
  {
    name: "Pitching PDPs",
    lead: "Beck",
    group: "players",
    about: "The pitching app: today's throwing, arm prep, daily work, logs and the schedule.",
    url: "https://keeganbeckstrom-cu.github.io/Cleary-PDP-s/",
    repo: "KeeganBeckstrom-CU/Cleary-PDP-s",
    icon: "img/pdp.webp"
  },
  {
    name: "CU Lifting",
    lead: "Beck",
    group: "players",
    about: "The 2026-27 lifting program: every phase and every lift, with demo videos.",
    url: "https://keeganbeckstrom-cu.github.io/cleary-lifting/",
    repo: "KeeganBeckstrom-CU/cleary-lifting",
    icon: "img/lifting.webp"
  },
  {
    name: "Pitching Lab",
    lead: "Beck",
    group: "staff",
    about: "2026 staff reports, head-to-head compare, 2027 projections and dugout cards.",
    url: "https://keeganbeckstrom-cu.github.io/cleary-pitching-lab/",
    repo: "KeeganBeckstrom-CU/cleary-pitching-lab",
    icon: "img/pitching-lab.webp",
    more: [{ name: "Hitting Lab", url: "https://keeganbeckstrom-cu.github.io/cleary-pitching-lab/hitting.html" }]
  },
  {
    name: "WHAC Baseball 2027",
    lead: "Beck",
    group: "staff",
    about: "The conference, team by team: player cards, scouting data and recruiting maps.",
    url: "https://keeganbeckstrom-cu.github.io/whac-baseball-2027/",
    repo: "KeeganBeckstrom-CU/whac-baseball-2027",
    icon: "img/whac.webp"
  },
  {
    name: "Great Lakes JUCO Stats",
    lead: "Beck",
    group: "staff",
    about: "The recruiting board: freshman stats for JUCO programs in five states, plus commitments.",
    url: "https://keeganbeckstrom-cu.github.io/Juco-Stats/",
    repo: "KeeganBeckstrom-CU/Juco-Stats",
    icon: "img/juco.webp"
  }
];
