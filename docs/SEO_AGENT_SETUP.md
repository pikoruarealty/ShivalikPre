# Weekly SEO Agent: One-Time Setup

This guide switches on the weekly SEO agent for www.shivalikpresente.com. Every **Tuesday** it reads Google Search Console and Google Analytics, compares our pages with the pages that rank above them, makes up to five improvements, has a second Claude check every line, checks the site still builds, and opens a pull request (PR). While automatic publishing is on, an approved PR goes live by itself, the live website is checked, and the change is taken back if that check fails. A PR the second Claude holds waits for a person.

**Off switch:** in **Settings → Secrets and variables → Actions → Variables**, set `SEO_AUTO_PUBLISH` to `off`. PRs then wait for a person to merge them; a merge goes live within minutes. Only the value `on` publishes automatically.

The agent's rules are in [`SEO_AGENT.md`](SEO_AGENT.md). Its change history is in [`seo-log.md`](seo-log.md).

Each section says who must do it. Paste tokens and keys **only** into GitHub's secret form, never into chat, email or a file in the repository. The repository is public.

---

## Part 1. GitHub repository owner (`pikoruarealty`)

### 1a. Give the SEO developer write access

1. Open https://github.com/pikoruarealty/ShivalikPre
2. Click **Settings** (top bar of the repository; you must be signed in as the owner).
3. In the left menu, click **Collaborators** (under "Access").
4. Click **Add people**.
5. Type `omwasneverhere-coder`.
6. Select that account from the list.
7. Click **Add omwasneverhere-coder to this repository**.

On a personal-account repository every collaborator can push branches and open PRs. Protect `main` (step 1c) so changes still go through review.

### 1b. Allow GitHub Actions to open pull requests

1. In the repository, click **Settings**.
2. In the left menu, click **Actions**, then **General**.
3. Scroll to **Workflow permissions**.
4. Select **Read and write permissions**.
5. Tick **Allow GitHub Actions to create and approve pull requests**.
6. Click **Save**.

### 1c. (Recommended) Protect `main`

1. In **Settings**, click **Branches** in the left menu.
2. Click **Add classic branch protection rule**.
3. In **Branch name pattern**, type `main`.
4. Tick **Require a pull request before merging**.
5. Tick **Require status checks to pass before merging**.
6. In the search box that appears, type `build` and select **build-and-check**. It is listed only after the CI workflow has run once.
7. Click **Create**.

### 1d. Add the four secrets

The workflow reads these exact names. Values come from Parts 2–4.

| Secret name | What it is | Comes from |
| --- | --- | --- |
| `CLAUDE_CODE_OAUTH_TOKEN` | Lets the agent use Claude | Part 2 |
| `GOOGLE_SA_KEY` | The Google service-account key (the whole JSON file contents) | Part 3 |
| `GA4_PROPERTY_ID` | The GA4 property number (digits only, e.g. `123456789`) | Part 4 |
| `GSC_SITE_URL` | The Search Console property, exactly as Google names it | Part 5 |

For each one:

1. In the repository, click **Settings**.
2. In the left menu, click **Secrets and variables**, then **Actions**.
3. Click **New repository secret**.
4. In **Name**, type the secret name exactly as in the table.
5. In **Secret**, paste the value.
6. Click **Add secret**.

GitHub never shows a secret again after saving. To change one, click its pencil icon and paste a new value.

---

## Part 2. Claude token (whoever holds the Claude subscription that will pay for runs)

Use a new token for this site. Do not reuse another project's.

1. On a computer with Claude Code installed, open **Terminal**.
2. Type `claude setup-token` and press Enter.
3. A browser window opens. Sign in to the Claude account that should be billed.
4. Click **Authorize**.
5. Back in Terminal, a long token starting with `sk-ant-oat` is printed.
6. Select and copy the token.
7. Paste it straight into GitHub as the secret `CLAUDE_CODE_OAUTH_TOKEN` (Part 1d).
8. Close the Terminal window. Do not save the token anywhere else.

Each weekly run uses Claude Opus at high effort and can take up to about two hours. It counts against that subscription's usage limits.

---

## Part 3. Google Cloud: a service account for reading the data

**If you already have a service account that Search Console and Analytics accept (for example from another website), use it and skip 3a to 3d.** Since about April 2026 Google can answer "email not found" when a newly created service account is added in Parts 4f and 5c. An older account does not have this problem. Save its key as `GOOGLE_SA_KEY` and add its email in 4f and 5c.

A service account is a robot Google login. It gets **read-only** access to Search Console and GA4 and nothing else. Create a **new** project for this site.

### 3a. Create the project

1. Open https://console.cloud.google.com and sign in with the Google account that should own it.
2. Click the project picker at the top left (next to the Google Cloud logo).
3. Click **New project**.
4. In **Project name**, type `shivalik-seo-agent`.
5. Click **Create**.
6. Wait for the notification, then click **Select project**.

### 3b. Turn on the three APIs

Repeat for each of these: **Google Search Console API**, **Google Analytics Data API**, **Google Analytics Admin API**.

1. Click the search bar at the top.
2. Type the API name.
3. Click the result under **Marketplace** or **APIs**.
4. Click **Enable**.

### 3c. Create the service account

1. In the search bar, type `Service accounts` and open **Service accounts (IAM & Admin)**.
2. Click **+ Create service account**.
3. In **Service account name**, type `seo-agent`.
4. Click **Create and continue**.
5. Leave **Role** empty and click **Continue**.
6. Click **Done**.
7. Copy the account's email from the list (it looks like `seo-agent@shivalik-seo-agent.iam.gserviceaccount.com`). This email is not secret; Parts 4 and 5 need it.

### 3d. Create its key and put it straight into GitHub

1. Click the `seo-agent` account's email in the list.
2. Click the **Keys** tab.
3. Click **Add key**, then **Create new key**.
4. Select **JSON**.
5. Click **Create**. A `.json` file downloads.
6. Open the file in a plain text editor (TextEdit: Format → Make Plain Text).
7. Select all and copy.
8. Paste it into GitHub as the secret `GOOGLE_SA_KEY` (Part 1d).
9. Delete the downloaded file and empty the Trash.

If step 5 shows "Service account key creation is disabled", a Google Workspace organisation policy is blocking keys. An organisation admin must allow it for this project (policy `iam.disableServiceAccountKeyCreation`).

---

## Part 4. Google Analytics 4 (GA4 admin, then Vercel owner)

The site already contains GA4 code. It switches on as soon as a measurement ID is set in Vercel. No cookie banner is shown, by the owner's decision.

### 4a. Create the property and web stream (skip if one already exists for this site)

1. Open https://analytics.google.com
2. Click **Admin** (gear icon, bottom left).
3. Click **+ Create**, then **Property**.
4. In **Property name**, type `Shivalik Présenté website`.
5. Set **Reporting time zone** to **India** and **Currency** to **Indian Rupee**.
6. Click **Next**, answer the business questions, and click **Create**.
7. When asked to choose a platform, click **Web**.
8. In **Website URL**, type `www.shivalikpresente.com` (with `https://` selected).
9. In **Stream name**, type `Website`.
10. Click **Create and continue** (or **Create stream**).
11. Copy the **Measurement ID** shown at the top right (starts with `G-`).

### 4b. Note the property ID for the agent

1. In **Admin**, click **Property details** (under "Property settings").
2. Copy the **Property ID** (digits only, at the top right).
3. Save it in GitHub as the secret `GA4_PROPERTY_ID` (Part 1d).

### 4c. Vercel owner: switch on tracking

1. Open https://vercel.com and open the project **shivalik-pre**.
2. Click **Settings**.
3. In the left menu, click **Environment Variables**.
4. In **Key**, type `NEXT_PUBLIC_GA4_ID`.
5. In **Value**, paste the Measurement ID (`G-…`) from 4a.
6. Under **Environments**, keep only **Production** ticked, so test previews do not mix into real data.
7. Click **Save**.
8. Click **Deployments** in the top bar.
9. On the newest Production deployment, click the **⋯** menu.
10. Click **Redeploy**, then **Redeploy** again to confirm.

The ID is read when the site is built, so it has no effect until this redeploy. To check: open the site, then in GA4 open **Reports**, then **Realtime**. Your own visit should appear within a minute.

### 4d. Mark enquiries as a key event

The site sends `lead_form_success` after a verified enquiry is delivered. An event can be marked only after it has happened at least once, which can take up to 24 hours to show.

1. In GA4, click **Admin**.
2. Click **Events** (under "Data display").
3. Find `lead_form_success`.
4. Click the star (or switch on **Mark as key event**) on its row.

If it is not listed yet, use **Admin → Key events → New key event** instead, type `lead_form_success`, and click **Save**.

### 4e. Record which button each enquiry came from

1. In **Admin**, click **Custom definitions** (under "Data display").
2. Click **Create custom dimension**.
3. In **Dimension name**, type `source`.
4. Set **Scope** to **Event**.
5. In **Event parameter**, type `source`.
6. Click **Save**.

### 4f. Give the service account read access

1. In **Admin**, click **Property access management** (under "Property settings").
2. Click the blue **+**, then **Add users**.
3. Paste the service-account email from 3c.
4. Untick **Notify new users by email**.
5. Select the role **Viewer**.
6. Click **Add**.

---

## Part 5. Google Search Console (current property owner)

The site already serves a Google verification file (`/google88e5e1df7c2e6e66.html`), so a Search Console property has very likely been verified by someone, probably the previous developer. Find out who owns it before creating anything new.

### 5a. Find the property

1. Open https://search.google.com/search-console
2. Click the property picker at the top left.
3. Look for `https://www.shivalikpresente.com/` (a "URL prefix" property) or `shivalikpresente.com` (a "Domain" property).

- **Listed:** go to 5c.
- **Not listed in your account:** ask the previous developer to add you as an **Owner** (they do 5c with your email and the role Owner), or verify again with 5b.

### 5b. Verify (only if nobody can give access)

1. In the property picker, click **+ Add property**.
2. Under **URL prefix**, type `https://www.shivalikpresente.com/`.
3. Click **Continue**.
4. Open **Other verification methods**, then **HTML tag**.
5. Copy only the long code between `content="` and `"`.
6. Vercel owner: add an environment variable `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` with that code (Production), then redeploy (same steps as 4c).
7. Back in Search Console, click **Verify**.

### 5c. Add the service account

1. With the property selected, click **Settings** (bottom of the left menu).
2. Click **Users and permissions**.
3. Click **Add user**.
4. Paste the service-account email from 3c.
5. Set **Permission** to **Restricted**.
6. Click **Add**.

### 5d. Submit the sitemap

1. In the left menu, click **Sitemaps** (under "Indexing").
2. In **Add a new sitemap**, type `sitemap.xml`.
3. Click **Submit**.

### 5e. Save the property name for the agent

Save the property **exactly** as Google names it as the secret `GSC_SITE_URL` (Part 1d):
- URL-prefix property: `https://www.shivalikpresente.com/` (with the final slash)
- Domain property: `sc-domain:shivalikpresente.com`

---

## Part 6. First runs (SEO developer)

Merge the site-changes PR (`seo/first-improvements`) **before** the agent PR, because the agent's rules and checks rely on files it adds.

1. Merge the agent PR (`seo/weekly-agent-setup`) after its **Build and check** run is green.
2. In the repository, click **Actions**.
3. In the left list, click **SEO agent (weekly)**.
4. Click **Run workflow** (right side).
5. Tick **data_only**.
6. Click the green **Run workflow** button.
7. When it finishes, open the run, then the **Pull Search Console, URL Inspection and GA4 data** step. Every line should say a source was read. Lines saying "skipped" or "failed" name the missing secret or access.
8. Repeat steps 3–6 with **data_only** unticked for a full run. It opens a PR titled "SEO weekly: …" when it finds work worth doing.

After this, it runs by itself every Tuesday, some time between 00:47 IST and the evening. Two starters work without any computer of yours switched on, and only the first start each week does the work:

- **GitHub's timer** (`seo-agent.yml`), which can be hours late, so it has many start times. Wednesday to Saturday catch up a missed Tuesday.
- **A Claude cloud task**, "Shivalik weekly SEO agent: backup start", on Tuesday and Wednesday at 09:40 IST. It pushes an empty commit to a `claude/` branch; `seo-agent-start.yml` then starts the agent and deletes the branch. It is listed at https://claude.ai/code/routines in the Claude account that created it.

## How you hear about each run

GitHub emails the person named as `NOTIFY` in `seo-agent.yml`: "This is live now", "This is waiting for you" (both on the pull request), "The weekly SEO run needs you" (an issue), or "nothing to change this week". If no message has arrived by Wednesday evening, open **Actions → SEO agent (weekly)** and press **Run workflow**.

---

## What to check in each weekly PR

- Every fact on a changed page appears in `src/data/project.ts`, `src/data/project-facts.ts` or existing site text. Nothing from portals.
- No traffic numbers anywhere in the PR or files (the workflow also blocks this).
- The **Build and check** status is green. PRs opened by the agent do not start CI by themselves. GitHub shows them as "action required"; that is normal, because the agent run has already done the same checks. To run it anyway, open **Actions → Build and check → Run workflow** on the PR branch.
- The changes read well on the Vercel preview link in the PR.
- The **Needs from the team** list, which goes to the boss and the sales team.

Merging puts the change live immediately. If unsure, do not merge; leave a comment instead.
