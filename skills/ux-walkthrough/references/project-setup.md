# Project setup

Everything this skill knows about one project lives in `ux-walkthrough/` at the repository root. The skill supplies the method; the project supplies the stage.

```
ux-walkthrough/
  walk-config.json     how to start, check, sign in to and seed this app
  personas/<id>.md     one file per persona
  journeys/<id>.md     one file per job a persona does
  runs/<run>/          one folder per run, never overwritten
```

## First use

When `ux-walkthrough/` does not exist, work these out before drafting the config. Read only what you need to start the app; leave page and route source alone if you may have to walk without a subagent.

1. **How the app starts.** `package.json` scripts, a `Makefile`, `docker-compose.yml`, the README. Note the command and the local URL and port.
2. **How to tell it is up.** A health route if there is one; otherwise the base URL.
3. **How sign-in works locally.** Look for a seeded test account, a development-only login route, a local mail catcher (Mailpit, MailHog, a framework's email preview), or an existing end-to-end test helper that already signs in. Reuse what the project's own tests use.
4. **How data is seeded.** A seed script, fixtures, a factory command, or a development-only provider that fakes a third party.
5. **How routes are defined.** A routes file, a generated route tree, or a pages folder. This is what `changedRoutes` reads.
6. **The app's own words.** Navigation labels, feature names and route names, for `productTerms`.

Copy `templates/walk-config.json` to `ux-walkthrough/walk-config.json`, fill in what you found, and leave a hook empty when nothing fits. Show the draft to the user and wait for a yes before running any command in it. Say which hooks are empty and what the fallback will be.

## walk-config.json

| Field | Meaning |
| --- | --- |
| `baseUrl` | Where the local or test app answers, such as `http://localhost:3000` |
| `start` | The command that starts the app. Used once to restart after a failure |
| `hooks.health` | See below |
| `hooks.signIn` | See below |
| `hooks.seed` | See below |
| `hooks.changedRoutes` | See below |
| `states` | The starting states `seed` understands, each with one line saying what it holds |
| `productTerms` | The app's own words. Goals are checked against this list before a journey is sealed |
| `allowlist.console` | Console messages to ignore, as substrings |
| `allowlist.network` | Failed requests to ignore, as `METHOD path-prefix` or a status code and path |
| `allowlist.ui` | Things on screen that are development tooling and not the app, such as a framework's dev toolbar |
| `hasDarkMode` | `true`, `false`, or `"system"` when it follows the browser setting. `false` covers any app with one colour scheme, light or dark; the dark mode check is then `not applicable` |
| `connector` | For the connector surface: how a walker reaches the tools. See `agent-persona.md` |

## The four hooks

Each hook is one shell command, run from the repository root. Placeholders in braces are replaced before running. A hook exits 0 on success and anything else on failure, and prints what the walk needs to standard output.

| Hook | Placeholders | Prints | Must also |
| --- | --- | --- | --- |
| `health` | none | Nothing needed | Fail when the server is not serving this checkout, where the project can tell |
| `signIn` | `{email}`, `{run}` | What a person would receive: a one-time code, a sign-in link, or the path of a saved browser session | Refuse any host that is not local or a named test host |
| `seed` | `{email}`, `{state}`, `{run}` | Nothing needed | Be safe to run twice |
| `changedRoutes` | `{base}` (a git ref) | One route pattern per line | Nothing |

Fallbacks when a hook is empty:

- **health.** Fetch `baseUrl` and expect a 2xx. This cannot tell a stale build from a fresh one, so record `serving this checkout: not checked`.
- **signIn.** Use a test account the project documents. If there is none, ask the user to sign in to a test account in the browser and hand over the session. Never ask for, or type, a password to a real account.
- **seed.** Walk whatever state the account is in. Record `starting state: as found` in `run.json` and describe it in the report, since a re-run can only be compared if the state is the same.
- **An app with no accounts** still has a starting state: the browser's. Name it in `states` (for example `fresh-visitor`). Before the walk, look at the site's cookies and local storage, clear them or use a fresh profile, and reload to confirm the page shows its defaults. Anything you clicked while writing the intended path may have been remembered.
- **changedRoutes.** Run `git diff --name-only <base>...HEAD`, then map changed files to routes by reading the router. A changed shared component reaches every route that renders it; list those too, and say when the list is a best guess.

A hook is the project's code. Before running a hook that is new, or whose command has changed since the last run, show the command to the user.

## What to commit

Commit `walk-config.json`, `personas/`, `journeys/`, and for each run `run.json`, `moves.jsonl`, `findings.jsonl`, `report.md` and any comparison. These are small and are what makes a later run comparable.

Screenshots are large. Suggest adding `ux-walkthrough/runs/*/screens/` to `.gitignore` and let the user decide. Do not edit `.gitignore` without asking.

## Hosts

By default, walk only `localhost`, `127.0.0.1`, `[::1]`, or a name ending in `.localhost` or `.test`. To walk a staging or preview host, the user must name it in the conversation. Never run `seed` or create accounts against production. A read-only walk of a public production page, with no sign-in and no writes, is fine when the user asks for it; record the host in `run.json`.
