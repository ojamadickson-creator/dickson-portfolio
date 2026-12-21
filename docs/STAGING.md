# Staging and production workflow

This repository uses `develop` as the testing/integration branch and `main` as
production. Production is deployed from `main` to Vercel for
`ojamadickson.xyz`. Do not commit experimental work directly to `main`.

## Branch flow

```text
feature/<short-name>
        |
        | pull request + CI
        v
     develop  --->  Vercel Preview and/or Google Cloud staging
        |
        | test, review, approve
        | pull request + CI
        v
       main   --->  Vercel production (ojamadickson.xyz)
```

1. Start each change from the latest `develop`:
   `git switch develop`, `git pull`, then
   `git switch -c feature/<short-name>`.
2. Commit the change on the feature branch and push it.
3. Open a pull request from `feature/<short-name>` into `develop`.
4. Wait for the **CI** workflow (`npm ci`, `npm run check`,
   `npm run build`) to pass.
5. Merge into `develop`. Test the resulting Vercel Preview deployment and/or
   the Google Cloud staging deployment on desktop and phone.
6. When staging is approved, open a pull request from `develop` into `main`.
7. Merge only after the approval checklist below passes. Merging to `main`
   is the production release.

Small documentation-only fixes may go through the same flow; keeping one
route avoids accidentally publishing untested application changes.

## Environments

| Environment | Branch/source | Purpose | Data |
| --- | --- | --- | --- |
| Local | `feature/*` | Development | Local/test data only |
| Staging | `develop` | Integration and acceptance testing | Staging Supabase project/tables and staging secrets |
| Production | `main` | Public website | Production Supabase project/tables and production secrets |

### Vercel Preview

Vercel creates Preview deployments for non-production branches when the Git
integration is enabled. Use the Preview URL for the `develop` deployment to
check pages, embedded apps, forms, authentication redirects, and phone layout
before approving a release. Preview environment variables must point to
staging services, not production data.

### Google Cloud staging

Google Cloud can host a second staging copy (for example, a container on
Cloud Run) using the free-trial credits. Deploy the same commit that is on
`develop`, give it staging-only environment variables/secrets, and use it for
container, logging, monitoring, and rollback practice. Google Cloud staging
does not replace the `main` -> Vercel production deployment unless that
decision is made explicitly later.

## Environment variables and secrets

- Never commit `.env` files, API keys, service-role keys, OAuth client
  secrets, or personal access tokens.
- Keep separate values for staging and production in Vercel Preview vs.
  Production settings, GitHub Actions secrets/environments, and Google Cloud
  Secret Manager.
- Use a separate Supabase project for staging where possible. If separate
  projects are not available yet, use clearly separated staging tables/users
  and never run destructive tests against production rows.
- Public browser keys (for example, a Supabase publishable/anon key) still
  need Row Level Security policies; never expose a Supabase service-role key
  in browser code.
- OAuth redirect/origin settings must list the exact staging and production
  origins separately. A staging origin must not silently reuse production
  credentials.
- Rotate any secret that is accidentally committed, even if the commit is
  later removed.

## Approval checklist before merging develop into main

- [ ] CI is green on the pull request (`npm run check` and `npm run build`).
- [ ] The exact staging commit was tested, not an older Preview deployment.
- [ ] Desktop and phone layouts checked; no sideways scrolling or blank app
      frames.
- [ ] Changed pages/apps open from navigation and direct URLs.
- [ ] Forms, sign-in/sign-out, password reset, and data saving tested with
      staging accounts/data where relevant.
- [ ] No production data was created, changed, or deleted during testing.
- [ ] No secrets or personal data appear in code, screenshots, logs, or docs.
- [ ] Accessibility basics checked: labels, keyboard focus, readable contrast,
      and zoom not disabled.
- [ ] Rollback target identified: previous known-good `main` commit and the
      corresponding Vercel deployment.
- [ ] Dickson has approved the production release.

## Rollback

If production breaks after a release:

1. In Vercel, promote/redeploy the previous known-good production deployment
   first to restore the site quickly.
2. In GitHub, revert the bad merge/commit on a new branch, run CI, and merge
   the revert through the normal pull-request flow. Do not force-push `main`.
3. If a database migration caused the problem, stop writes if necessary and
   restore/fix data using the production backup procedure before redeploying.
4. Record what failed, which commit/deployment was restored, and what test
   will prevent a repeat.

For Google Cloud staging, roll back by routing traffic to the previous Cloud
Run revision or redeploying the previous known-good image digest.

## Useful commands

```bash
git switch develop
git pull
git switch -c feature/my-change
npm ci
npm run check
npm run build
git push -u origin feature/my-change
```

After a feature is merged into `develop`, update local branches before
starting the next change:

```bash
git switch develop
git pull
```
