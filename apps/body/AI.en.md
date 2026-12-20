# AI assistant

The **AI** button at the top opens the assistant. You write to it in plain English, as you would to a person, and it drives the app for you: it finds structures, runs commands and, if you ask, prepares and plays a spoken presentation.

Examples:
- "colour all hinge joints red"
- "give a 3-minute lesson on the carpal bones"
- "animate a slow walk and explain the phases of the step"
- in the Body app: "colour red all the muscles supplied by the right radial nerve", "show me the retroperitoneal organs"

You can also use it from the command bar or the microphone by starting with "AI,": `AI, colour the sesamoid bones`. If "Pass the commands the app doesn't understand to the AI" is on in the settings, every unrecognised command is handed to the assistant.

The assistant remembers the conversation: you can say "now do it in blue" or "add the ankles too". **New** clears the conversation, **Stop** interrupts the current request and presentation.

In English mode the assistant answers in English and its spoken lines use an English voice. Internally it still writes the app commands in Italian syntax: that is expected, and you will see them in the script console.

## How it works

The AI never touches the model directly: it uses the same commands as the command bar and the scripts, through a few tools.

| Tool | What it is for |
|---|---|
| `cerca` (search) | finds the exact names of structures (in the Skeleton also joints, with their type, and landmarks) |
| `esegui` (run) | runs a script, immediately or as a presentation with voice and subtitles |
| `stato` (state) | reads what is visible, coloured, selected, and the pose |
| `scheda` (card) | Body only: reads a structure's card: origin, insertion, action, innervation |

So anything the AI does you could also do by hand. Line errors appear in the script console, and the AI tries to fix them itself.

Two Skeleton commands were added for the AI, and you can use them too:
- `posa el_r=90 sh_fl_r=45 in 1.5 s`: sets exact angles for one or more joints (key names are the slider names, `_r` right and `_l` left);
- `colour the right elbow joint red`: puts a coloured dot on the joint that follows its movements; `remove the marks` clears them.

**Warning**: improvised lessons are written by the AI and are not checked. They are usually correct but may contain errors. For study, compare them with your course texts.

## Setup

Open **AI → ⚙**. There are three ways to connect an AI.

### 1. Proxy on your own site (recommended)

The key stays a secret on Cloudflare and never reaches the browser. The package's `_worker.js` acts as a proxy on `/api/ai` and checks that the request comes from someone who passed the Cloudflare Access login.

1. **Where the file goes.** `_worker.js` must be in the **root folder** of the Pages project: next to `index.html` if you upload one app, or above the folders if you upload both together (one `_worker.js` serves both). It works with `wrangler pages deploy` and with drag-and-drop of the folder or zip in the dashboard.
2. **Variables.** In the dashboard: Workers & Pages → your project → Settings → Variables and Secrets. Add:
   - `ANTHROPIC_API_KEY` (type *Secret*) if you use Claude, and/or `OPENAI_API_KEY` (*Secret*) if you use OpenAI;
   - `ACCESS_TEAM_DOMAIN`: your Zero Trust team name, e.g. `myteam` (the part before `.cloudflareaccess.com`);
   - `ACCESS_AUD`: Zero Trust → Access → Applications → your application → Overview → *Application Audience (AUD) Tag*.
3. **Redeploy.** Variables take effect from the next deploy.
4. **Check.** In the app: AI → ⚙ → Provider "Automatic" or "Proxy" → **Test the connection**. If you set both keys, choose one under "AI used by the proxy".

To check the proxy by hand, open `https://yoursite/api/ai/ping`: it should answer `{"ok":true,"anthropic":true,…}`. A `401` means `ACCESS_TEAM_DOMAIN` or `ACCESS_AUD` do not match.

The proxy refuses every request until Access is configured. For a quick test only you can set `ALLOW_WITHOUT_ACCESS=1`, but then anyone who knows the address can use your key: remove it straight afterwards.

### 2. Key in the browser

Choose "Anthropic, key in the browser" or "OpenAI, key in the browser" and paste the key. Fine for local tests on your own computer. The key stays saved in the browser (`localStorage`) if "Remember the keys" is on, so anyone using that computer can read it. Do not use it on shared computers.

### 3. claude.ai preview

In the preview published on claude.ai the assistant uses Claude without a key ("Automatic" picks it by itself). On first use claude.ai asks for consent.

### Models

- Anthropic: `claude-sonnet-5-5` (default). For very complex requests `claude-opus-5-5`, slower and more expensive; for simple commands `claude-haiku-5-5`.
- OpenAI: `gpt-6.2-sol` (default), via the Responses API.

You can change the names in the settings when new models come out.

### Costs

Each request sends the AI the full command guide and the list of structures: about 5,000 tokens (Skeleton) or 2,000 (Body), plus 1,000–4,000 tokens of answer. An improvised lesson needs a few more calls. Cost depends on the model: check the provider's prices and, if you like, set a monthly spending limit in its console. API keys are billed by usage, separately from a Claude or ChatGPT subscription.
