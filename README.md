# Laptop Guru

A responsive Next.js App Router website for the Laptop Guru repair centre in
Patna. The homepage shows the listed repair services, shop owner, repair steps,
real workshop photos, shop hours and address. The navigation opens dedicated
pages for services, the repair process, about, shop photos, FAQs, feedback and
contact. The visible Login/Register entry opens the customer account page. The
chatbot and FAQ share the listed prices: service charge ₹300, new
charger ₹400, and cable ₹100. The site includes a web app manifest,
click-to-call and WhatsApp links, and directions to the shop, which is open
Monday to Saturday, 10:00 AM to 10:00 PM.
Customers can create an account, send a repair enquiry, and submit shop-visit
feedback. FastAPI stores account and submission data in PostgreSQL.
The owner dashboard at `/owner` is protected by separate owner credentials.
The existing email contact link remains available; the site does not send email
notifications. Email addresses on customer accounts are optional and are not
verified.

## Run locally

Use Node.js 20 or newer, Python 3.10 or newer, and PostgreSQL 14 or newer. In
the repository root, set up the frontend:

```bash
npm install
copy .env.example .env.local
npm run dev
```

In a second terminal, set up and start FastAPI:

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `backend/.env`: set the PostgreSQL connection URL, `ADMIN_USERNAME`, and a
unique `ADMIN_PASSWORD` of at least 16 characters. Create the `laptopguru`
database in PostgreSQL first; the backend creates its tables automatically.
Then run:

```powershell
uvicorn app.main:app --reload --port 8000
```

Open [http://localhost:3000](http://localhost:3000). The customer login and
registration page is `/account`; the private owner dashboard is `/owner`.
FastAPI's interactive API documentation is at [http://localhost:8000/docs](http://localhost:8000/docs).
The PostgreSQL URL and credentials stay in the ignored `backend/.env` file and
must not be committed.
The backend API and endpoint list are documented in [backend/README.md](./backend/README.md).

When using a forwarded/tunnelled frontend, set `NEXT_PUBLIC_API_URL` in
`.env.local` to the forwarded FastAPI URL. Add the exact frontend origin to
`FRONTEND_ORIGINS` in `backend/.env`. For cross-site HTTPS tunnels set
`COOKIE_SECURE=true` and `COOKIE_SAMESITE=none`; do not use HTTP for a public
deployment.

To create a production frontend build, run `npm run build` and then `npm start`.

## Photo sources

The service cards use their original category images. The carousel, repair
highlight and shop gallery use photos supplied by Laptop Guru. The About section
retains the separately supplied owner portrait.
