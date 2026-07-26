# Isaac Moses Bell — Portfolio

Personal portfolio for Isaac Moses Bell: a product-minded full-stack developer with
more than a decade of construction delivery and project-management experience.

The site presents software and construction as complementary disciplines:
practical problem-solving, clear systems, dependable delivery and end-to-end
ownership.

## Highlights

- Responsive, mobile-first layout with accessible navigation
- Hybrid construction/software visual system built in CSS
- Product case studies for NeonTrade and Aimer Farming
- Current-first career timeline spanning software and construction
- Keyboard-accessible product-demo modals
- Contact form backed by PostgreSQL and Nodemailer
- Admin authentication and message management

## Stack

- Next.js 15, React 19 and TypeScript
- CSS and Framer Motion
- Prisma and PostgreSQL
- NextAuth
- Nodemailer
- Vercel Analytics

## Local development

Use Node.js 20 or newer.

```bash
git clone https://github.com/Isaac-Bell/my-portfolio.git
cd my-portfolio
npm ci
```

Create `.env.local` with the services you intend to use:

```bash
DATABASE_URL=
EMAIL_USER=
EMAIL_PASS=
NEXTAUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
ADMIN_EMAILS=
```

Generate the Prisma client and start the site:

```bash
npx prisma generate
npm run dev
```

Open `http://localhost:3000`.

## Production check

```bash
npm run build
npm run start
```
