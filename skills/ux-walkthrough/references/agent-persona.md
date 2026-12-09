# An agent as the persona

Some apps can be used by AI agents as well as people, through a connector: an MCP server or a tool API. An agent that arrives with a goal and a tool list is a first-time user like any other. This walk asks the same question of that surface: can the job be done?

This surface is newer and less tried than the browser walk. Say so in the report.

## What changes and what does not

| | Browser | Connector |
| --- | --- | --- |
| The walker gets | Persona, goal, start URL | Persona, goal, the tool list as the connector publishes it |
| The walker must not get | Source, intended path, "it works" | The same, and also the app's docs, its web UI, and example calls |
| A move | A click, submit or navigation | A tool call |
| Intended path | The designer's clicks | The designer's sequence of calls |
| "It works" | A state you can check | The same state, checked by you outside the walker |
| Sweep | Other pages, 375 px, dark mode, keyboard | The tools the journey did not use: read each description once |

The method is otherwise the same: seal the journey first, keep the walker blind, record as you go, verdict first.

## The persona file

Set `surface: connector`. Describe the agent as you would a person:

- **Who sends it**: whose agent this is and what they asked it for
- **What it knows**: only general knowledge and the goal. It has not read this app's docs
- **What it starts with**: credentials for a walk account, already attached. Never a real account

Write the goal as the person who sent the agent would say it: "refund yesterday's order from Sam", not "call `orders.refund` with the order id".

## Reaching the tools

The walker needs to call the real tools against the local or test app. In order of preference:

1. **The connector is already attached in this session** and subagents can call its tools. Tell the walker the tool name prefix.
2. **A bridge the walker can run**: a command that lists tools and calls one, such as an MCP inspector's command line or an HTTP request to the connector's endpoint. Put the two commands in `connector` in `walk-config.json` and give them to the walker.
3. **Neither.** The journey is `Not walked`, with the reason `connector not reachable in this session`. Tell the user what would make it reachable.

Never play the connector yourself. Do not answer the walker's calls from the source code or from what a tool "would" return. A simulated walk proves nothing.

Point the connector at the walk account and the local app. Check which host it talks to before the first call.

## What the walker does

- Reads the tool list first, as published: names, descriptions and parameter schemas. That is all it knows about the app.
- Picks tools from their names and descriptions alone. It does not probe with made-up arguments to learn a schema the description should have stated; if it has to, that is a finding.
- Logs one line to `moves.jsonl` per call: the tool, the arguments in brief, why it chose that tool, and what came back.
- Stops when it believes the job is done and says which result told it so; or when it runs out of tools to try; or after 40 calls.

Then you judge the outcome exactly as for a browser walk. Check "it works" in the app's real state: through the web UI, the database, or a read you make yourself. A tool that returned success while nothing changed is a False success.

## Findings

The kinds are the same fixed list. Read on this surface they mean:

| Kind | On a connector |
| --- | --- |
| `false-success` | The tool reported success and the state did not change |
| `dead-end` | The job cannot be finished through the tools: a step exists only in the web UI |
| `error` | A call fails with a server error or a malformed result |
| `no-feedback` | The result does not say what changed, or does not return the id the next call needs |
| `cant-find` | No tool's name or description says it does this step, though one does |
| `wrong-words` | A tool or parameter is named in the app's internal terms |
| `unreadable-value` | A result carries raw ids or units the agent must convert to answer its person |
| `form-friction` | A required parameter the agent has no way to know, or a format the schema does not state |
| `empty-state` | An empty result gives no hint whether nothing exists or the query was wrong |
| `inconsistent` | Sibling tools differ in naming, argument shape or result shape |
| `slow` | A call slow enough to time out, or with no way to check progress |

`layout-broken`, `dark-mode`, `keyboard` and `polish` do not apply.

In each finding, `route` is the tool's name and `where` is the part of it the problem is about: a parameter, the description, the result, or an error. When no tool exists for a step, `route` is `-` and `where` names the step of the intended path.

## Things worth checking in the sweep

Read the tools the journey did not use, once each, and note:

- **Error messages.** Does a failed call say what to do next, or only that it failed?
- **Chaining.** Does each result carry the ids and values the next likely call needs?
- **Destructive tools.** Does the description say the action cannot be undone? Is there a dry run or a confirmation step?
- **Long lists.** Is there paging or a filter, or does one call return everything?
- **Noise.** Are there so many near-identical tools that choosing among them took several wrong calls?

Do not call a destructive tool to see what it does. Read its description and judge that.

## Severity

Use the same four levels, judged for the person who sent the agent. The tiebreak becomes: "would the person have to step in and do it by hand?" Yes means Major or above.
