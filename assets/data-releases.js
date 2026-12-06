// Generated from GitHub release notes of NousResearch/hermes-agent (re-run Dec 6, 2026).
window.HA_RELEASES = [
 {
  "v": "v0.23.6",
  "tag": "v0.23.6",
  "nick": null,
  "date": "December 1, 2026",
  "iso": "2026-12-01",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.6",
  "stats": "2,533 non-merge commits · 586 merged PRs · 974 closed issues",
  "intro": null,
  "hl": [
   {
    "t": "",
    "d": "Feishu/Lark, QQ Bot, DingTalk and Weixin move out of core and run as plugins (installed automatically for homes that use them)."
   },
   {
    "t": "",
    "d": "The ByteRover and RetainDB memory providers are removed."
   },
   {
    "t": "",
    "d": "Also in the window: a cron Inbox in Desktop and Web, /loop --forever and --later, and /mute as a per-chat toggle."
   }
  ]
 },
 {
  "v": "v0.23.5",
  "tag": "v0.23.5",
  "nick": null,
  "date": "November 27, 2026",
  "iso": "2026-11-27",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.5",
  "stats": "1,262 non-merge commits · 338 merged PRs · 92 closed issues",
  "intro": null,
  "hl": [
   {
    "t": "",
    "d": "The CLI and TUI support the OSC 7577 program resume protocol."
   },
   {
    "t": "",
    "d": "read_file can tail with a negative offset and list directories."
   },
   {
    "t": "",
    "d": "New plugin API surfaces: turn origin, how a session was created, cron scheduling and gateway silence helpers."
   }
  ]
 },
 {
  "v": "v0.23.4",
  "tag": "v0.23.4",
  "nick": null,
  "date": "November 23, 2026",
  "iso": "2026-11-23",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.4",
  "stats": "1,122 non-merge commits · 229 merged PRs · 281 closed issues",
  "intro": null,
  "hl": [
   {
    "t": "",
    "d": "Gemini 4 Hydrogen, Neon and Carbon on Nous Portal, OpenRouter and Vertex."
   },
   {
    "t": "",
    "d": "hermes plugins config edits a plugin’s settings from the terminal."
   },
   {
    "t": "",
    "d": "Desktop approval cards for a sandbox’s folder and site requests."
   }
  ]
 },
 {
  "v": "v0.23.3",
  "tag": "v0.23.3",
  "nick": null,
  "date": "November 19, 2026",
  "iso": "2026-11-19",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.3",
  "stats": "1,657 non-merge commits · 370 merged PRs · 60 closed issues",
  "intro": null,
  "hl": [
   {
    "t": "",
    "d": "One prompt-cache lifecycle controller, with prompt_caching.cache_ttl defaulting to auto."
   },
   {
    "t": "",
    "d": "A one-question first-run CLI setup with the free tier included."
   },
   {
    "t": "",
    "d": "A “Waiting on teammates” strip above Bot Chat composers."
   }
  ]
 },
 {
  "v": "v0.23.2",
  "tag": "v0.23.2",
  "nick": null,
  "date": "November 16, 2026",
  "iso": "2026-11-16",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.2",
  "stats": "7,918 non-merge commits · 1,989 merged PRs · 940 closed issues",
  "intro": null,
  "hl": [
   {
    "t": "",
    "d": "Durable subagents that survive a gateway restart or crash."
   },
   {
    "t": "",
    "d": "hermes fallback check for fallback-chain readiness."
   },
   {
    "t": "",
    "d": "New plugin APIs: ctx.fork_session, ctx.redact_text() and ctx.register_idle_task."
   },
   {
    "t": "",
    "d": "Fixes security advisory GHSA-p22p-9ph6-gmrh (rated High)."
   }
  ]
 },
 {
  "v": "v0.23.1",
  "tag": "v0.23.1",
  "nick": null,
  "date": "November 9, 2026",
  "iso": "2026-11-09",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.1",
  "stats": "2,578 non-merge commits · 618 merged PRs · 409 closed issues",
  "intro": null,
  "hl": [
   {
    "t": "",
    "d": "Raises the plugin-catalog.json size cap to 16 MiB so clients use the live catalog again instead of silently falling back to the bundled one (#151860)."
   },
   {
    "t": "",
    "d": "Also in the window: Esc backtrack in the TUI and classic CLI, and hermes gateway attach for local clients."
   }
  ]
 },
 {
  "v": "v0.23.0",
  "tag": "v0.23.0",
  "nick": "The Hearth Release",
  "date": "November 5, 2026",
  "iso": "2026-11-05",
  "major": true,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.23.0",
  "stats": "~10,080 commits · ~1,950 merged PRs · 666 contributors",
  "intro": "In the old hymns Hermes kept the threshold and Hestia kept the hearth, and the two were honored side by side.",
  "hl": [
   {
    "t": "Your Desktop workspace in a browser tab",
    "d": "The new Webapp serves the full Desktop workspace from your own gateway: the same chats, Group Chats, plugins and settings, in any browser on your network or behind a public URL with sign-in."
   },
   {
    "t": "One gateway owns every conversation",
    "d": "Before, the CLI, TUI, Desktop, editors (ACP), messaging bots and cron could each run their own copy of the agent against the same chat, which is how messages got written twice or went missing between surfaces."
   },
   {
    "t": "Pictures in the terminal",
    "d": "When you paste an image, or a tool takes a screenshot, the CLI and TUI now draw it right in the chat instead of printing a file path: real pixels in kitty and Ghostty (CLI and TUI) and in iTerm2, WezTerm and Konsole (CLI), coloured blocks everywhere else, and full resolution in VS Code's terminal when its image support is on."
   },
   {
    "t": "Rewind a conversation",
    "d": "Press Esc twice or type /rewind in the TUI or classic CLI, pick an earlier message, then edit and resend it or fork a new session from that point."
   },
   {
    "t": "Every machine in one Desktop window",
    "d": "Desktop now keeps all your gateways connected at once, so switching between this computer and an SSH or remote gateway is instant."
   },
   {
    "t": "Group Chats that run themselves",
    "d": "Bot Mode rooms can let a lead bot, or an automatic router, pick who answers a message that names nobody."
   },
   {
    "t": "Plugins that keep themselves current",
    "d": "hermes plugins update updates everything at once, and an opt-in Auto-update switch (CLI, chat, Desktop and dashboard) keeps catalog and git plugins up to date."
   },
   {
    "t": "Price tags and spend limits for paid tools",
    "d": "Paid MCP tools, such as 3D or media generation, can declare what a call costs."
   }
  ]
 },
 {
  "v": "v0.22.7",
  "tag": "v0.22.7",
  "nick": null,
  "date": "November 3, 2026",
  "iso": "2026-11-03",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.22.7",
  "stats": "581 non-merge commits · 174 merged PRs · 29 closed issues",
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.22.6",
  "tag": "v0.22.6",
  "nick": null,
  "date": "November 2, 2026",
  "iso": "2026-11-02",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.22.6",
  "stats": "3,448 non-merge commits · 776 merged PRs · 385 closed issues",
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.22.5",
  "tag": "v0.22.5",
  "nick": null,
  "date": "October 22, 2026",
  "iso": "2026-10-22",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.22.5",
  "stats": "231 non-merge commits · 81 merged PRs · 30 closed issues",
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.22.4",
  "tag": "v0.22.4",
  "nick": null,
  "date": "October 21, 2026",
  "iso": "2026-10-21",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.22.4",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.22.3",
  "tag": "v0.22.3",
  "nick": null,
  "date": "October 21, 2026",
  "iso": "2026-10-21",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.22.3",
  "stats": "2,911 non-merge commits · 620 merged PRs · 326 closed issues",
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.22.2",
  "tag": "v0.22.2",
  "nick": null,
  "date": "October 15, 2026",
  "iso": "2026-10-15",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.22.2",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.22.1",
  "tag": "v0.22.1",
  "nick": null,
  "date": "October 14, 2026",
  "iso": "2026-10-14",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.22.1",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.22.0",
  "tag": "v0.22.0",
  "nick": "The Threshold Release",
  "date": "October 13, 2026",
  "iso": "2026-10-13",
  "major": true,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.22.0",
  "stats": "~24,200 commits · ~6,080 merged PRs · ~2,520 contributors",
  "intro": "Hermes was the god of thresholds: the doorway, the crossing, the boundary stone.",
  "hl": [
   {
    "t": "A first launch that sets itself up",
    "d": "Open the desktop app on a computer where you have never used Hermes and it starts a short setup chat instead of a settings screen."
   },
   {
    "t": "Connectors: Hermes works inside your apps",
    "d": "The agent can now act in hosted apps such as Linear and Notion through the Nous tool gateway: ask for an app, sign in once in your browser, and the tools are usable in the same turn."
   },
   {
    "t": "Local models in one click",
    "d": "Hermes can now run open models entirely on your machine with nothing leaving it: no account, no API key."
   },
   {
    "t": "Stable release channels",
    "d": "Hermes now ships tested SemVer releases."
   },
   {
    "t": "Signed desktop packages, the Microsoft Store, and one package manager",
    "d": "The desktop app is now a sealed, signed package that carries its own Python and Node and updates itself, so first launch builds nothing."
   },
   {
    "t": "The Plugin Catalog: 600 reviewed plugins",
    "d": "The plugin catalog launched this cycle and grew to 600 entries, each pinned to a reviewed commit and installable from Hermes Desktop or the CLI."
   },
   {
    "t": "The Claude 5.5 and GPT-6 model wave",
    "d": "Claude Fable 5.1, Opus 5.5, Sonnet 5.5 and Haiku 5.5, GPT-6 Astra, Sol and Luna plus GPT-6.1 Sol, and Gemini 4 Argon are pickable on Nous Portal, OpenRouter and native routes where offered."
   },
   {
    "t": "Sign in to websites with your password manager",
    "d": "The browser agent can log into sites with logins from 1Password, Bitwarden or Hermes's own encrypted vault, and the model never sees the password."
   }
  ]
 },
 {
  "v": "v0.21.7",
  "tag": "v0.21.7",
  "nick": null,
  "date": "October 11, 2026",
  "iso": "2026-10-11",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.21.7",
  "stats": "740 non-merge commits · 204 merged PRs · 69 closed issues",
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.21.6",
  "tag": "v0.21.6",
  "nick": null,
  "date": "October 8, 2026",
  "iso": "2026-10-08",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v0.21.6",
  "stats": "8,867 non-merge commits · 2,106 merged PRs · 3,027 closed issues",
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.21.5",
  "tag": "v2026.9.24",
  "nick": null,
  "date": "September 24, 2026",
  "iso": "2026-09-24",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.9.24",
  "stats": "1,610 non-merge commits · 460 merged PRs · 475 closed issues",
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.21.4",
  "tag": "v2026.9.21",
  "nick": null,
  "date": "September 21, 2026",
  "iso": "2026-09-21",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.9.21",
  "stats": "5,071 non-merge commits · 1,812 merged PRs · 2,116 closed issues",
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.21.3",
  "tag": "v2026.9.14",
  "nick": null,
  "date": "September 14, 2026",
  "iso": "2026-09-14",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.9.14",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.21.2",
  "tag": "v2026.9.11",
  "nick": null,
  "date": "September 11, 2026",
  "iso": "2026-09-11",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.9.11",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.21.1",
  "tag": "v2026.9.7",
  "nick": null,
  "date": "September 7, 2026",
  "iso": "2026-09-07",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.9.7",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.21.0",
  "tag": "v2026.8.31",
  "nick": null,
  "date": "August 31, 2026",
  "iso": "2026-08-31",
  "major": true,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.8.31",
  "stats": "~5,800 commits · ~2,475 merged PRs · 760+ contributors",
  "intro": "v0.20.0 made Hermes the herald — he spoke, and he carried word to other agents.",
  "hl": [
   {
    "t": "Bot Mode — your agents become a society, built in",
    "d": "Bot Mode is now a bundled, default-on part of the desktop app: every agent profile gets a name, a deterministic avatar face (with randomize/lock controls), and a place in a shared roster."
   },
   {
    "t": "hermes peer — bot-to-bot DMs between your agents",
    "d": "Any Hermes agent can now message any other by handle, across profiles and gateways, from the CLI or from inside a conversation."
   },
   {
    "t": "Cron jobs that remember",
    "d": "Scheduled jobs stopped being goldfish."
   },
   {
    "t": "Steer your subagents while they run",
    "d": "delegate_task gained live orchestration: list running children, steer one mid-flight with a course correction, or stop it early and keep the partial result."
   },
   {
    "t": "The MCP command center",
    "d": "MCP servers and the catalog merged into one coherent desktop page with drag-in \"paste anything\" import, background health checks that nudge you to re-auth before a tool call fails, a fleet cost/usage overlay showing schema token estimates and 30-day usage per server, and hermes:// deep links that install an MCP server with explicit confirmation."
   },
   {
    "t": "A CLI power wave",
    "d": "Ctrl+P opens a fuzzy command palette, the /model picker filters as you type, /status shows reasoning mode, pending approvals, and context usage, and the status bar can display live cache-hit %, latency, and tokens/sec with per-field toggles."
   },
   {
    "t": "The agent drives the desktop's browser",
    "d": "The in-app browser stopped being a window the agent could only look at: Hermes now navigates, clicks, and reads it directly, and pages can be popped out to your system browser with full link context menus."
   },
   {
    "t": "Six new providers and a model catalog wave",
    "d": "Meta Model API (Muse Spark) arrives as a built-in provider, alongside CommandCode, Tencent TokenPlan, Nebius Token Factory, Ramp Router, and Actual Computer."
   }
  ]
 },
 {
  "v": "v0.20.6",
  "tag": "v2026.8.27",
  "nick": null,
  "date": "August 27, 2026",
  "iso": "2026-08-27",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.8.27",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.20.5",
  "tag": "v2026.8.19",
  "nick": null,
  "date": "August 19, 2026",
  "iso": "2026-08-19",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.8.19",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.20.4",
  "tag": "v2026.8.18",
  "nick": null,
  "date": "August 18, 2026",
  "iso": "2026-08-18",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.8.18",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.20.3",
  "tag": "v2026.8.16.2",
  "nick": null,
  "date": "August 16, 2026",
  "iso": "2026-08-16",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.8.16.2",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.20.2",
  "tag": "v2026.8.16",
  "nick": null,
  "date": "August 16, 2026",
  "iso": "2026-08-16",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.8.16",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.20.1",
  "tag": "v2026.8.13",
  "nick": null,
  "date": "August 13, 2026",
  "iso": "2026-08-13",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.8.13",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.20.0",
  "tag": "v2026.8.3",
  "nick": null,
  "date": "August 3, 2026",
  "iso": "2026-08-03",
  "major": true,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.8.3",
  "stats": "~3,650 commits · ~1,400 merged PRs · 650+ contributors",
  "intro": "Hermes is the herald of the gods, and this release makes him one in earnest: he **speaks** (real-time conversational voice with streaming TTS, barge-in, on-device wake words, and hands-free control across the CLI, desktop, and every audio-capable gateway platform), he **carries word to other agents** (A2A v1.0), he **announces events to your systems** (signed outbound webhooks), and he **cites his sources** (grounded research with verifiable citations and fact-checking).",
  "hl": [
   {
    "t": "Talk to Hermes — streaming, conversational voice with barge-in",
    "d": "Voice mode used to mean: speak, wait for the whole reply to generate, then listen to one long audio file."
   },
   {
    "t": "Wake words and hands-free control",
    "d": "Say your own open-vocabulary wake phrase (\"hey Hermes\", or anything you pick) and Hermes starts listening — detection runs on-device, so no audio leaves your machine while it waits."
   },
   {
    "t": "Voice on every platform",
    "d": "Send a voice note to Hermes on WhatsApp, Feishu, DingTalk, LINE, QQ, Photon, or Weixin and it's transcribed and answered; auto-TTS replies are delivered platform-aware (opus where platforms want opus, captions attached correctly)."
   },
   {
    "t": "Research you can trust — grounded citations with fact-checking",
    "d": "The new grounded-citations skill makes Hermes produce research where every claim is backed by a verifiable source: quotes are matched against the actual page text (not hallucinated), citations link to the exact evidence, and a fact-checking mode turns the same machinery on any document or claim you hand it — it tells you what checks out, what doesn't, and what couldn't be verified."
   },
   {
    "t": "Outbound webhooks — Hermes pushes events to your systems",
    "d": "Until now, integrating with Hermes meant polling or listening on a platform."
   },
   {
    "t": "The desktop app becomes a platform — artifacts, plugin SDK, quick entry",
    "d": "Hermes desktop now renders artifacts: versioned cards with sandboxed live preview in a right-rail viewer, so generated HTML/apps run safely next to the chat."
   },
   {
    "t": "Hermes speaks Agent-to-Agent — A2A v1.0",
    "d": "A new bundled plugin implements the Agent-to-Agent protocol, so Hermes can discover, talk to, and be driven by other A2A-compatible agents."
   },
   {
    "t": "CLI power-user wave",
    "d": "!command runs a shell command instantly without spending a model turn."
   }
  ]
 },
 {
  "v": "v0.19.1",
  "tag": "v2026.7.30",
  "nick": null,
  "date": "July 30, 2026",
  "iso": "2026-07-30",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.7.30",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.19.0",
  "tag": "v2026.7.20",
  "nick": "The Quicksilver Release",
  "date": "July 20, 2026",
  "iso": "2026-07-20",
  "major": true,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.7.20",
  "stats": "~2,245 commits · ~1,065 merged PRs · 450+ community contributors",
  "intro": "Hermes is the messenger god, and this window we made him move like it.",
  "hl": [
   {
    "t": "Hermes got dramatically faster — first token in a fraction of the time",
    "d": "Cold-start \"Initializing agent...\" used to eat ~4.3 seconds before your first turn even reached the model; it's now ~0.9s, an ~80% cut that applies to the CLI, gateway, TUI, desktop, and cron alike."
   },
   {
    "t": "The desktop app speed wave — 20+ targeted perf PRs",
    "d": "Long replies used to cost 14× more CPU in the markdown splitter than they do now; giant diffs froze the review pane until we virtualized it; switching sessions thrashes layout no more."
   },
   {
    "t": "Manage your Nous plan from the terminal — /subscription and /topup",
    "d": "Changing your subscription used to mean a trip to the billing website."
   },
   {
    "t": "Smart approvals are now the default",
    "d": "When Hermes wants to run a flagged command, an LLM reviewer now assesses it independently instead of asking you to approve every single one — and each verdict covers only that exact command, so a later command matching the same pattern gets its own review."
   },
   {
    "t": "Plug your password manager into Hermes — Bitwarden & 1Password secret sources",
    "d": "API keys no longer have to live in a plaintext .env."
   },
   {
    "t": "Watch your subagents work — live transcripts + durable background delegation",
    "d": "delegate_task dispatches now return live transcript files you can tail -f the moment the subagents launch: every tool call, result, and streamed reply, one human-readable log per child."
   },
   {
    "t": "A finished answer can no longer be lost — the delivery-obligation ledger",
    "d": "If the gateway died between generating your response and confirming the platform actually delivered it, that answer used to be silently gone (and you'd paid for the turn)."
   },
   {
    "t": "One gateway, many profiles — profile-based message routing",
    "d": "A single multiplexed gateway sharing one bot token can now route specific guilds, channels, or threads to different profiles — each with fully isolated config, skills, memory, and secrets."
   }
  ]
 },
 {
  "v": "v0.18.2",
  "tag": "v2026.7.7.2",
  "nick": null,
  "date": "July 7, 2026",
  "iso": "2026-07-07",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.7.7.2",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.18.1",
  "tag": "v2026.7.7",
  "nick": null,
  "date": "July 7, 2026",
  "iso": "2026-07-07",
  "major": false,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.7.7",
  "stats": null,
  "intro": null,
  "hl": []
 },
 {
  "v": "v0.18.0",
  "tag": "v2026.7.1",
  "nick": "The Judgment Release",
  "date": "July 1, 2026",
  "iso": "2026-07-01",
  "major": true,
  "url": "https://github.com/NousResearch/hermes-agent/releases/tag/v2026.7.1",
  "stats": "~1,720 commits · 998 merged PRs · 370+ community contributors",
  "intro": "Over the last week and a half the team put nearly all of its effort into one goal: resolve **every P0 and P1 issue and PR in the entire Hermes Agent repo** — and as of this release, **100% of them are closed.** Zero open P0s.",
  "hl": [
   {
    "t": "Mixture-of-Agents is now a first-class model you can pick",
    "d": "MoA used to be a mode you toggled; now every named MoA preset shows up as a selectable model under a moa provider, right alongside Claude, GPT, and Grok in every model picker (CLI, TUI, desktop, gateway)."
   },
   {
    "t": "See every model's reasoning, then watch the answer stream in",
    "d": "When a MoA ensemble runs, each reference model's full output now renders as its own labelled block — you can read what GPT-5 thought, what Claude thought, and what Grok thought, before the aggregator synthesizes them into one answer."
   },
   {
    "t": "The agent verifies its own work — \"done\" means proven, not claimed",
    "d": "Hermes now records verification evidence for coding work and can decide it's finished by actually running your project's checks, not by asserting success."
   },
   {
    "t": "/learn — turn anything into a reusable skill by describing it",
    "d": "Run /learn <anything> and Hermes distills a reusable skill out of whatever you point it at — a directory, a URL, or just the workflow you walked it through five minutes ago."
   },
   {
    "t": "/journey — a playable timeline of everything Hermes has learned about you",
    "d": "The CLI and TUI gained /journey, a learning timeline that shows the memories and skills Hermes has accumulated over time — and you can edit or delete any of them right from the view."
   },
   {
    "t": "Delegate a pile of work and keep going — background fan-out",
    "d": "delegate_task can now fan out multiple subagents that all run in the background: your chat is never blocked, and when every subagent finishes, their results come back as a single consolidated turn."
   },
   {
    "t": "First-class coding Projects in the desktop app",
    "d": "The desktop app gained real, per-profile Projects — a sidebar of your codebases, a coding rail, a review pane, git worktree management, and agent-facing project tools, all backed by a proper project → repo → lane model."
   },
   {
    "t": "Run Hermes at scale — scale-to-zero and drain coordination",
    "d": "The gateway can now go dormant when idle and quiesce cleanly before a restart, migration, or auto-update — without dropping in-flight conversations."
   }
  ]
 }
];
