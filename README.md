# SealedShop Agent — Terminal 3 Build+Scale

Privacy-preserving AI agent for small shops, built on the Terminal 3 Developer
Platform (T3N ADK). The agent handles customer orders without ever seeing raw
PII: it sends placeholders (`{{customer.phone}}`) and asks yes/no questions;
the T3 Network TEE fills values inside the enclave after checking the owner's
delegation grant.

- Demo: https://ahoyyuhuy.github.io/sealedshop-agent/
- Video: https://github.com/ahoyyuhuy/sealedshop-agent/releases/download/demo-v1/sealedshop-demo.mp4
- Slides: https://github.com/ahoyyuhuy/sealedshop-agent/releases/download/demo-v1/pitch-deck.pdf

## Run
```bash
npm install
npm test
# optional live T3N: claim free key+credits at https://www.terminal3.io/claim-page
T3N_API_KEY=<your key> npm start   # http://localhost:4176
```
Without a key the server runs in clearly-labeled demo mode; with a key it
authenticates to T3N testnet via `@terminal3/t3n-sdk` (trust anchor verified,
SIWE auth, tenant DID from session) per docs.terminal3.io quickstart.

## Adoption proof plan
Shop order flow (demo data), unique DIDs + credits consumed on T3N once the
key is claimed, user dashboard at `/api/status`, social posts tagging
@terminal3io. Traction is 80% of grant scoring — real users first.
