"""Builds assets/data.js from release JSON saved in research/ (not committed)."""
import json, re, datetime
R = json.load(open('research/releases.json'))
stable = [x for x in R if not x['prerelease']]
# from v0.23.6 back to v0.18.0
out = []
PATCH_NOTES = {
 'v0.23.6': ['Feishu/Lark, QQ Bot, DingTalk and Weixin move out of core and run as plugins (installed automatically for homes that use them).', 'The ByteRover and RetainDB memory providers are removed.', 'Also in the window: a cron Inbox in Desktop and Web, /loop --forever and --later, and /mute as a per-chat toggle.'],
 'v0.23.5': ['The CLI and TUI support the OSC 7577 program resume protocol.', 'read_file can tail with a negative offset and list directories.', 'New plugin API surfaces: turn origin, how a session was created, cron scheduling and gateway silence helpers.'],
 'v0.23.4': ['Gemini 4 Hydrogen, Neon and Carbon on Nous Portal, OpenRouter and Vertex.', 'hermes plugins config edits a plugin\u2019s settings from the terminal.', 'Desktop approval cards for a sandbox\u2019s folder and site requests.'],
 'v0.23.3': ['One prompt-cache lifecycle controller, with prompt_caching.cache_ttl defaulting to auto.', 'A one-question first-run CLI setup with the free tier included.', 'A \u201cWaiting on teammates\u201d strip above Bot Chat composers.'],
 'v0.23.2': ['Durable subagents that survive a gateway restart or crash.', 'hermes fallback check for fallback-chain readiness.', 'New plugin APIs: ctx.fork_session, ctx.redact_text() and ctx.register_idle_task.', 'Fixes security advisory GHSA-p22p-9ph6-gmrh (rated High).'],
 'v0.23.1': ['Raises the plugin-catalog.json size cap to 16 MiB so clients use the live catalog again instead of silently falling back to the bundled one (#151860).', 'Also in the window: Esc backtrack in the TUI and classic CLI, and hermes gateway attach for local clients.'],
}
def et_date(iso):
    dt = datetime.datetime.fromisoformat(iso.replace('Z', '+00:00')) - datetime.timedelta(hours=4 if 3 < int(iso[5:7]) < 11 else 5)
    return dt.strftime('%B %-d, %Y')
started = False
for x in stable:
    b = x['body'] or ''
    name = x['name']
    ver = re.search(r'v\d+\.\d+\.\d+', name).group(0)
    nick = re.search(r'— (The [A-Za-z]+ Release)', name)
    m = re.search(r'\*\*Release Date:\*\*\s*([A-Za-z]+ \d+, \d{4})', b)
    date = m.group(1) if m else et_date(x['published_at'])
    iso = datetime.datetime.strptime(date, '%B %d, %Y').strftime('%Y-%m-%d')
    major = ver.endswith('.0')
    since = re.search(r'\*\*Since [^*]+:\*\*\s*([^\n]+)', b)
    about = re.search(r'contains \*\*([\d,]+) non-merge commits\*\*.*?\*\*([\d,]+) merged PRs\*\* and \*\*([\d,]+) closed issues\*\*', b, re.S)
    intro = re.search(r'^> \*\*(The [^*]+)\*\*\s*(.+)$', b, re.M)
    hl = []
    if major:
        hm = re.search(r'## [^\n]*Highlights\n(.*?)\n(---|## )', b, re.S)
        for l in (hm.group(1) if hm else '').split('\n'):
            mm = re.match(r'\s*[-*] \*\*(.+?)\*\*\s*[—:-]\s*(.+?\.)(\s|$)', l)
            if mm:
                d = re.sub(r'\*\*|`', '', mm.group(2))
                d = re.sub(r'\[([^\]]+)\]\([^)]+\)', r'\1', d)
                hl.append({'t': re.sub(r'`', '', mm.group(1)), 'd': d})
        hl = hl[:8]
    else:
        hl = [{'t': '', 'd': s} for s in PATCH_NOTES.get(ver, [])]
    stats = None
    if since:
        s = since.group(1).replace('**', '')
        parts = [p.strip() for p in s.split('·')]
        keep = [p for p in parts if any(k in p for k in ('commits', 'merged PRs', 'contributors'))]
        stats = ' · '.join(keep)
    elif about:
        stats = f"{about.group(1)} non-merge commits · {about.group(2)} merged PRs · {about.group(3)} closed issues"
    out.append({'v': ver, 'tag': x['tag_name'], 'nick': nick.group(1) if nick else None, 'date': date, 'iso': iso,
                'major': major, 'url': x['html_url'], 'stats': stats,
                'intro': (intro.group(2).split('. ')[0] + '.') if intro else None, 'hl': hl})
    if ver == 'v0.18.0':
        break
open('assets/data-releases.js', 'w').write('// Generated from GitHub release notes of NousResearch/hermes-agent (re-run Dec 6, 2026).\nwindow.HA_RELEASES = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
print(len(out))
for o in out: print(o['v'], o['date'], o['nick'], len(o['hl']), o['stats'])
