# Owner dashboard — Rica's Collections

Open the dashboard at **`/admin`** on your website, e.g. `https://your-site.com/admin`. There is no link to it in the shop, so only people who know the address will find it (and they still need your login).

**Install it as an app:** open `/admin` on your phone and tap **Install Rica's Admin** on the sign-in page (iPhone: Share → *Add to Home Screen*). It gets its own icon, separate from the shop app, with shortcuts to Orders and Products.

| Page | What it does |
| --- | --- |
| **Dashboard** | Orders, items ordered, confirmed sales, the **most bought products** (7 days / 30 days / all time), orders per day for the last 2 weeks (Saturdays in pink), and recent orders. |
| **Products** | Add products with a photo from your phone or computer, edit prices and details, mark **Sold out** with one tap, hide products, delete products. Shows how many of each product has been bought. |
| **Orders** | Every "Checkout via WhatsApp" is saved as **Pending**. After you talk to the customer, set it to **Confirmed**, **Delivered** or **Cancelled**, and add a note (e.g. customer name or area). Cancelled orders don't count towards sales or best sellers. |

> Orders are recorded when a customer taps **Checkout via WhatsApp**. The customer still has to press *send* in WhatsApp, so confirm each order in the chat before marking it **Confirmed**.

---

## ✅ Current setup (done)

- Supabase project **ricas-collections** (organization *Rica's Collections*, Free plan, West EU) — database, security rules and photo storage are installed, public sign-ups are **off**.
- The shop is connected through `.env` (project URL + publishable key).
- Owner logins: the accounts listed under Supabase → Authentication → Users. Every account there has full owner access — remove any you don't want.
- The 15 starter products have been imported.

**Live site:** https://ricascollections.vercel.app · dashboard: https://ricascollections.vercel.app/admin (Vercel project *rica*, deploys automatically from the `main` branch on GitHub). The old address `rica-iota.vercel.app` automatically forwards here.

> Only share **ricascollections.vercel.app**. Vercel also shows long "deployment" links (e.g. `rica-xxxx-browns-projects….vercel.app`) — those are private previews that ask for a Vercel login, so customers and the admin can't use them.

**Forgot your password?** On the sign-in page tap **Forgot password?**, enter your owner email, and open the link in the email on the same device — you'll be asked to choose a new password. (Supabase → Authentication → URL Configuration has the Site URL set to the live `/admin` page for this.)

**When you put the site online (Netlify, Vercel, etc.)** add these two environment variables in the host's settings, then redeploy:

```
VITE_SUPABASE_URL=https://begyhrtvnyeejwejzlsn.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_K9UaFtRoSeHK-LYNx3CIUA_DJVgaoOe
```

> Free Supabase projects pause after about a week with no activity. If the shop ever shows only the starter products and the dashboard can't sign in, open supabase.com → your project → **Restore**.

## Two modes

### 1. Demo mode (works now, no setup)
- Sign in with the PIN **2468** (change it with `VITE_ADMIN_PIN` in a `.env` file).
- Everything is saved **in that browser only**, so it's just for trying the dashboard out. Customers on other phones won't see your changes, and their orders won't reach you.

### 2. Online mode (what you need for the real shop) — free, ~10 minutes
1. Create a free account at **supabase.com** → **New project** (choose a region close to Ghana, e.g. *West EU*).
2. In the project: **SQL Editor** → **New query** → paste everything in `supabase/schema.sql` → **Run**.
3. **Authentication → Users → Add user**: enter *your* email and a strong password. This is your owner login.
4. **Authentication → Sign In / Providers**: turn **off** "Allow new users to sign up" so nobody else can create an account.
5. **Project Settings → API**: copy the **Project URL** and the **anon public** key.
6. In the project folder, copy `.env.example` to `.env` and paste them in:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   ```
7. Rebuild/redeploy the site (`npm run build`). If you use Netlify/Vercel, add the same two values under the site's **Environment variables** instead.
8. Open `/admin`, sign in with your email + password, go to **Products** and tap **Import starter products** to copy the current 15 products online.

From then on, products you add appear for every customer, and every WhatsApp checkout shows up in **Orders**.

**Security:** the anon key is safe to be public — the database rules in `schema.sql` only let customers *read products* and *create pending orders*. Only your signed-in account can change products or see orders. Never share your owner password or the **service_role** key.
