# Nexa website chat

Nexa is a React dashboard and embeddable customer chat widget backed by a
Python/Flask API, SQLite, and a small local Ollama model. Flask serves the
prebuilt React files, so the deployed app does **not** need a separate React
server.

## Run the app

1. Copy `.env.example` to `.env` (`Copy-Item .env.example .env` in
   PowerShell). Set your admin email, a random
   `NIMBUS_SECRET_KEY`, and your SMTP provider's host, sender, username, and
   app-password. The admin email becomes an administrator after its owner
   verifies a one-time email code. No dashboard password is used.
2. Install Python packages and prepare the model:

   ```powershell
   python -m pip install -r requirements.txt
   ollama pull qwen2.5:3b
   ```

3. Start the complete website from the project root:

   ```powershell
   python app.py
   ```

4. Visit `http://127.0.0.1:5000`.

The public product homepage, passwordless sign-in, dashboard, and embedded
widget are served by Flask from the same origin. The React development server
is optional. For a separate frontend host, configure a same-origin reverse
proxy to the Flask API; do not ship a localhost backend URL to customers.

## Search engine setup

The public homepage includes a descriptive title and metadata for search and
social sharing, SoftwareApplication structured data, `robots.txt`, and an XML
sitemap at `/sitemap.xml`. Its three plans and public prices are embedded in
the page, so visitors can view them without signing in or a separate pricing
API request. Set `NIMBUS_PUBLIC_URL` to the canonical HTTPS
homepage origin (for example, `https://your-real-domain.example`) in deployment
configuration. Without it, canonical metadata and the sitemap use the current
request host; configure a fixed public URL before production to avoid indexing
staging or alternate hostnames.

After deploying on your real domain, verify the homepage and sitemap in Google
Search Console and Bing Webmaster Tools, then request indexing. Rankings for
terms such as “retail AI” or “AI chatbot for retail” depend on the real domain,
competition, useful content, and external signals; metadata cannot guarantee a
ranking. Nexa supports general business websites, and the homepage describes
the retail chatbot use case without claiming unsupported retail-specific
integrations.

The email sign-in codes expire after 10 minutes and have request and attempt
limits. To test on a private development computer without configuring SMTP,
set `NIMBUS_ALLOW_CONSOLE_OTP=true` in `.env`; codes are then printed in the
Python console. Do not enable console OTP on a shared or public server.

For **frontend development only**, run `npm install` and `npm run dev` inside
`frontend`. To update the checked-in, Flask-served frontend after changing
React source, run `npm run build` from `frontend`. Normal app use still requires
only `python app.py`.

## Accounts and roles

- Customers enter an email and verify a one-time code to sign in or create an
  account. No password login is provided.
- Set `NIMBUS_ADMIN_EMAIL` in `.env` to identify the administrator account.
  The address receives admin privileges after its owner verifies an email OTP.
- Admins can inspect platform-wide request totals, approximate unique browsers,
  per-account usage counts, successful response rate, and average time to first
  response text (from the visitor's request until the first answer text arrives).
  Only requests recorded after this timing update contribute to the metric;
  earlier records tracked full completion time instead.
  Admin APIs do not list customer websites, URLs, knowledge content, or
  individual visitor requests. Website workspace APIs only return workspaces
  owned by the signed-in account.
- Admins can suspend or delete customer accounts, assign plans and website
  allowances, and set subscription expiry dates.

## Plans and usage

- The public homepage shows Free (30 requests/month, one website), Pro
  (unlimited requests, one website, $5/month by default), and Custom (unlimited
  requests, at least two websites, $4 per website/month by default). Paid prices
  shown publicly follow the current admin-configured per-site monthly rates.
- **Free:** 30 chat requests per account per calendar month by default and one website.
- **Pro** and **Custom:** prices are editable by administrators, per website per
  month. Custom subscriptions require at least two websites. Admins configure
  discounts for 1, 2, 6, and 12-month terms.
- Customers can request 1–100 website slots. Only the allowance approved by an
  administrator is activated. The administrator may adjust the site count
  before approving a payment.
- Set `NIMBUS_FREE_REQUESTS_PER_MONTH` in `.env` to change the free allowance;
  setting it to `0` removes the monthly request cap.

### USDT payment review

The admin dashboard lets administrators configure receiving wallet addresses
for TRC20, ERC20, and BEP20 and choose pricing and term discounts. Customers
select a configured network, plan, term, and website count, send the displayed
USDT amount, and submit the transaction hash. A locally generated QR code
encodes the configured wallet address. Always independently verify the
transaction, token, amount, recipient, and chain in a trusted wallet or
explorer before approving. The app does **not** automatically verify blockchain
payments or custody funds.

Pending requests appear in the admin dashboard and trigger an email to
`NIMBUS_ADMIN_EMAIL`. On review, administrators may set the actual active
website allowance and include a response. That response is shown in the
customer billing dashboard and sent by email. SMTP must be configured for
notifications. A failed notification is reported in the API response; the
recorded payment remains visible in the dashboard.

USDT values are calculated as a 1:1 equivalent of USD pricing. No exchange-rate
feed, blockchain transaction verification, refund workflow, or payment
processor is connected. Do not treat this manual-review flow as automated
payment processing.

Each chat request is logged with the owning account, website, anonymous
browser-generated visitor ID, UTC timestamp, outcome, and model-response
latency. Browser IDs approximate unique visitors; they are not verified human
identities and can be cleared or changed by the visitor.

## Website knowledge and widget

1. Open **Knowledge base**, enter a business name and public website URL, and
   select **Fetch website content**. The importer reads the homepage and at most
   four relevant, same-host public HTML pages. Review the imported text and
   save it before using the assistant.
2. Open **Install widget** and place its unique script snippet before the
   website's closing `</body>` tag.
3. The floating widget streams Ollama responses and safely renders Markdown
   formatting such as **bold**, headings, lists, links, tables, and code. It
   can answer in English or Urdu, follows the visitor's language, and supports
   both Urdu script and Roman Urdu.

To test the widget from a local `.html` file, make the script URL point to the
Flask server, for example `http://127.0.0.1:5000/widget.js`. Do not use the Vite
development-server address (`:5173`) in a standalone file: its development
proxy is intended for a page opened from Vite, and a `file://` page has the
special browser origin `null`. Flask already provides the CORS preflight
headers required by the standalone widget.

Business information stays server-side and is sent as context to the small
model at answer time; this is retrieval, not model fine-tuning.

## Voice assistant

The website widget and signed-in dashboard chat preview can start a live voice conversation. It uses the
browser microphone, a self-hosted LiveKit media server, the local Ollama model,
and a self-hosted Speaches service for speech recognition and voice generation.
Silero voice detection lets the assistant answer after a short pause and stop
speaking when the caller interrupts. Audio is processed by the services you
host; this setup does not save call recordings.

The current voice stack is deployed with Docker Compose on Ubuntu or Docker
Desktop. For local Windows testing, start Docker Desktop and make sure its
Linux engine is running. In `.env`, set `LIVEKIT_PUBLIC_URL=ws://localhost:7880`,
`LIVEKIT_NODE_IP` to the host machine's LAN IPv4 address from `ipconfig`, and
provide separate, strong values for `LIVEKIT_API_KEY` and `LIVEKIT_API_SECRET`.
Local LiveKit mode advertises that LAN address and does not use a public STUN
server. Keep `NIMBUS_ENV=development` for local testing. For a public HTTPS
deployment, configure a public address and secure signaling separately.
Public deployments should use the reachable `wss://` address and set
`NIMBUS_ENV=production`, `NIMBUS_SECRET_KEY`, and
`NIMBUS_COOKIE_SECURE=true`. The Compose stack uses a persistent Docker volume
for SQLite; back up and migrate an existing `nimbus.sqlite3` database into
that volume before switching an existing installation. Then run:

```powershell
docker compose -f docker-compose.voice.yml up --build -d
```

The standard stack uses CPU inference for the Ubuntu server. On a Windows
machine with Docker Desktop NVIDIA GPU support configured, use the GPU override:

```powershell
docker compose -f docker-compose.voice.yml -f docker-compose.voice.gpu.yml up --build -d
```

Use `LIVEKIT_PUBLIC_URL=ws://localhost:7880` for local testing. The Compose
dashboard is available at `http://127.0.0.1:5001` so it can run alongside a
locally started app on port 5000. Public deployments need HTTPS/WSS termination
and the configured LiveKit UDP media port range (40000-40100) open in the
firewall; increase the matching LiveKit range and Compose mapping for higher
concurrency. The SIP service is optional and starts only with the `phone` profile. It uses
UDP/TCP 5060 and UDP 10000-10100 by default;
increase the matching `rtp_port` range and port mapping for more concurrent
phone calls. Do not expose the Ollama, Speaches, or Redis ports publicly.

Start the optional SIP gateway when configuring telephone calls:

```powershell
docker compose -f docker-compose.voice.yml --profile phone up -d
```

Ollama, LiveKit, speech recognition, and speech synthesis run on your machine;
there are no per-call AI service charges. Docker images and the AI model files
are free to download, but the initial setup needs an internet connection and
disk space. Once downloaded, inference can run offline. Electricity and your
own hardware are still required. Email OTP requires an SMTP provider; for
private local testing without email, set `NIMBUS_ALLOW_CONSOLE_OTP=true` in
`.env` and use the code printed in the web container logs.

The first speech-model request downloads model files and can take a while.
After the services start, open `http://127.0.0.1:5001`, sign in, go to
**Knowledge base**, save business information, and click **Start voice call**
in **Preview your assistant**. Allow microphone access when prompted. You can
check startup with `docker compose -f docker-compose.voice.yml ps` and view
service errors with `docker compose -f docker-compose.voice.yml logs -f`.

The default speech-to-text model supports English and Urdu recognition. The
default Kokoro voice is English; choose a locally hosted TTS model and voice
that support Urdu if spoken Urdu output is required. `VOICE_TTS_URL`,
`VOICE_TTS_MODEL`, and `VOICE_TTS_VOICE` configure that choice, allowing a
separate self-hosted Urdu-capable, OpenAI-compatible TTS service. Speech
quality and response latency
depend on the selected models and available CPU/GPU resources; the Ubuntu
Compose profile uses CPU inference by default.

The existing one-line `widget.js` embed includes a **Start voice call** control,
so it can be installed on any website that allows custom scripts. In the
dashboard, go to **Knowledge base**, save business information, and use
**Start voice call** in the assistant preview to test it.
The browser must grant microphone access, and browsers require HTTPS (except
for localhost). Voice sessions count against the website owner's existing
monthly request allowance.

For an existing phone number, the carrier or PBX must provide SIP trunking or
call forwarding to a SIP trunk. The Compose stack includes the LiveKit SIP
gateway. Add a public DNS name for the SIP gateway, configure the carrier to
forward the number's calls there, and create an inbound trunk and dispatch rule
in LiveKit. For example, create an inbound trunk JSON file with your own E.164
number and the provider's supported authentication or IP allowlist:

```json
{
  "trunk": {
    "name": "Nexa support line",
    "numbers": ["+12025550123"],
    "allowed_addresses": ["YOUR_PROVIDER_SIP_IP_OR_CIDR"]
  }
}
```

Run `lk sip inbound create inbound-trunk.json`, then use the returned trunk ID
and the website ID shown in the dashboard to create a dispatch rule:

```json
{
  "dispatch_rule": {
    "name": "Nexa website support",
    "trunk_ids": ["YOUR_INBOUND_TRUNK_ID"],
    "rule": {
      "dispatch_rule_individual": {
        "room_prefix": "nexa-call-"
      }
    },
    "room_config": {
      "agents": [{
        "agent_name": "nexa-voice",
        "metadata": "{\"site_id\":\"YOUR_WEBSITE_ID\"}"
      }]
    }
  }
}
```

Run `lk sip dispatch create dispatch-rule.json`. Use the exact signaling
addresses and authentication requirements supplied by your carrier; replace
all example values, and never commit credentials. The individual dispatch
rule creates a separate call room, but LiveKit may include caller numbers in
room names/logs; review its privacy implications before enabling phone calls.
Carrier setup and caller-ID authorization are provider-specific; entering a
phone number alone cannot connect it. Phone trunk provisioning and outbound
phone dialing are not yet managed from the customer dashboard.

## Environment reference

See `.env.example` for SMTP settings, the admin email, `NIMBUS_SECRET_KEY`,
`NIMBUS_DB_PATH`, `NIMBUS_PUBLIC_URL`, `NIMBUS_COOKIE_SECURE`,
`NIMBUS_FREE_REQUESTS_PER_MONTH`, `OLLAMA_URL`, `OLLAMA_MODEL`, and voice
service settings.
Set `NIMBUS_COOKIE_SECURE=true` when serving the dashboard over HTTPS.

For production, set `NIMBUS_ENV=production`, use a stable random
`NIMBUS_SECRET_KEY` of at least 32 characters, and set
`NIMBUS_COOKIE_SECURE=true`. The app refuses to start in production without
those settings and refuses to run Flask's development server in production.
Install dependencies, build the frontend, then start the WSGI server behind an
HTTPS reverse proxy:

```powershell
waitress-serve --host=127.0.0.1 --port=5000 app:app
```

Before a real launch, configure HTTPS, SMTP, database backups, operational
monitoring, request limits appropriate for your traffic, and a database sized
for your deployment. The website importer pins connections to validated public
IP addresses, rejects non-public DNS results, rechecks redirects, and preserves
TLS certificate verification. Public widget endpoints remain unauthenticated
so customer websites can call them; customer dashboard APIs and account data
require OTP authentication and CSRF validation.

No application can be guaranteed free of security issues. This implementation
adds specific protections, but needs deployment-specific review, monitoring,
and ongoing updates before being described as fully production-ready.
