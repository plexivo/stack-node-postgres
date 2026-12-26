const css = `:root{color-scheme:light dark;--ink:#18181a;--soft:#66666e;--line:#e4e4e9;--card:#fff;--bg:#f5f5f6}
@media(prefers-color-scheme:dark){:root{--ink:#f5f5f7;--soft:#a1a1aa;--line:#2c2c33;--card:#18181b;--bg:#0e0e11}}
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:var(--bg);color:var(--ink);font:17px/1.5 system-ui,sans-serif}
main{width:min(520px,100%);padding:30px;border-radius:22px;background:var(--card);box-shadow:0 30px 80px -40px #0006,0 0 0 1px var(--line)}
h1{margin:0;font-size:28px;letter-spacing:-.03em}p{margin:6px 0 20px;color:var(--soft)}form{display:flex;gap:10px;margin:0}
input{flex:1;min-width:0;padding:13px 15px;border:1px solid var(--line);border-radius:12px;background:var(--bg);color:inherit;font:inherit}
button{padding:0 20px;min-height:48px;border:0;border-radius:12px;background:#673de6;color:#fff;font:600 16px system-ui;cursor:pointer}
ul{margin:20px 0 0;padding:0;list-style:none}li{border-top:1px solid var(--line)}li button{width:100%;padding:13px 2px;background:none;color:inherit;font:17px system-ui;text-align:left}
li button::before{content:"";display:inline-block;width:20px;height:20px;margin-right:12px;vertical-align:-4px;border:2px solid #673de6;border-radius:50%}li.done button{color:var(--soft);text-decoration:line-through}li.done button::before{background:#673de6}
footer{margin-top:22px;color:var(--soft);font-size:14.5px}`;
const safe = (text) => String(text).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const shell = (body, head = '') => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My app</title>${head}<style>${css}</style></head><body><main>${body}</main></body></html>`;

export const connecting = () => shell('<h1>Almost there.</h1><p>Connecting your database. This page refreshes by itself.</p>', '<meta http-equiv="refresh" content="5">');

export const page = (tasks, visits) => shell(`<h1>Your app is live.</h1><p>Add a task. It is saved in your own database.</p>
<form method="post" action="/tasks"><input name="title" maxlength="200" placeholder="What needs doing?" aria-label="New task" required><button>Add</button></form>
<ul>${tasks.map((t) => `<li${t.done ? ' class="done"' : ''}><form method="post" action="/tasks/${t.id}/done"><button>${safe(t.title)}</button></form></li>`).join('')}</ul>
${visits ? `<footer>Opened ${visits} times, counted in your cache.</footer>` : ''}`);
