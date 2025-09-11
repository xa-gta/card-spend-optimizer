# Card Spend Optimizer (minimal demo)

Small full-stack app (Next.js frontend + TypeScript Express backend).

## Prerequisites
- Node.js 20+
- Git

## How to run (two terminals)

### Terminal 1 — Backend
```bash
cd backend
npm i
npm run dev   # http://localhost:4000/health -> {"ok":true}
Terminal 2 — Frontend
bash
Copy code
cd frontend
npm i
npm run dev   # http://localhost:3000
One-command start (from repo root)
bash
Copy code
npm run dev-all
Using the app
Open http://localhost:3000

Click Generate Next-Month Plan (demo rules).

For analytics, upload a JSON file like:

json
Copy code
[
  {"id":"t1","date":"2025-08-05","merchant_raw":"BigBasket","mcc":"5411","category":"groceries","amount_inr":3200,"card_id":"cardA"},
  {"id":"t2","date":"2025-08-08","merchant_raw":"Zomato","mcc":"5812","category":"dining","amount_inr":1200,"card_id":"cardB"}
]
Or use the sample at shared/fixtures/sample_transactions_aug_2025.json.

Project structure
bash
Copy code
backend/    # API: /upload, /analytics/summary, /goals/:month
frontend/   # Next.js UI
shared/     # rule packs + fixtures
Notes
Uploaded data stored at backend/data/last_upload.json (git-ignored).

Next steps: PDF/CSV/XLS parsing, DB (Postgres/Prisma), auth, charts.