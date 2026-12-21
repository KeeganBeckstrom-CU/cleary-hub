# Cleary Baseball Hub

The shared front page for every Cleary Baseball app. Keegan Beckstrom ("Beck") and Brian Martin ("Marty") both edit it, often with Claude. Neither is a developer: explain things in plain words.

Live: https://keeganbeckstrom-cu.github.io/cleary-hub/ (GitHub Pages, from `main`, no build step)

## Before changing anything
1. Pull the latest `main`.
2. Look for open branches and pull requests, in case the other coach is mid-change.
3. Never copy this site or start a second hub. Work in this repo.

## Adding a project
- Add one entry to `projects.js`. The fields are explained at the top of that file. The page builds itself from it.
- Check the list first. If the project is already there, update that entry.
- Put a square icon (256px or bigger) in `img/`, or leave `icon` out to get a letter tile.
- Not ready for everyone? Use `group: "building"`.
- Open the page and click the new link before pushing.

## Pushing
- Adding or fixing a project entry can go straight to `main`.
- For a redesign or anything bigger, use a branch and a pull request.

## Rules
- This repo and site are public. No player names, stats, phone numbers, emails, passwords or keys.
- Cleary navy, red and turquoise. No white backgrounds.
- Keegan is shown as "Beck", never "Coach Beckstrom".
- The apps live in their own repos. Change an app there, not here.
