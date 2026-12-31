# SoleSum Security Monitoring & Incident Recovery Runbook

## 1. Automated Continuous Monitoring
- **GitHub Security Gate** (`.github/workflows/security.yml`): Runs on every push/PR to `master` and weekly every Monday at 05:00 UTC (`npm audit --audit-level=moderate`, CodeQL SAST, TypeScript, ESLint, `npm run test:tax`, `npm run test:security`, `npm run build`).
- **GitHub Dependabot** (`.github/dependabot.yml`): Weekly automated PRs for npm dependencies and GitHub Actions updates.
- **GitHub Secret Scanning & Push Protection**: Active on repository to block accidental credential commits before they reach `master`.
- **Vercel Platform DDoS & Edge WAF**: Always-on L3/L4/L7 DDoS mitigation plus declarative edge WAF rules in `vercel.json`.

## 2. Immediate Incident Response & Containment

### A. Suspected Bad Deployment or Regression
1. Roll back immediately to the last known-good Vercel production deployment (zero rebuild time):
   ```bash
   vercel rollback <last-known-good-deployment-url-or-id>
   ```
2. Verify `https://www.solesum.com` headers and routes.

### B. Active DDoS or Scraping / Abuse Spike
1. Enable Vercel Attack Challenge Mode immediately from the Vercel Dashboard (Firewall → Attack Challenge Mode) or CLI (`vercel firewall attack-mode enable`).
2. Add temporary IP or path blocks via Vercel Firewall (`vercel firewall ip-blocks add <cidr>`).
3. Disable Attack Challenge Mode once traffic normalizes so search engine crawlers are unaffected.

### C. Vulnerable Dependency Disclosed (CVE)
1. Run `npm audit` and `npm audit fix` (or update the affected package in `package.json`).
2. Run full local verification:
   ```bash
   npm run test:tax && npm run test:security && npm run lint && npm run build
   ```
3. Commit, push to `master`, deploy to Vercel, and confirm `https://www.solesum.com` returns HTTP 200 with all security headers intact.

### D. Accidental Secret Exposure
1. Immediately revoke and rotate the exposed credential at the provider.
2. Remove the secret from the repository and rewrite git history if committed (`git filter-repo` or BFG Repo-Cleaner).
3. Verify zero exposed environment variables via `vercel env ls`.

## 3. Recovery Verification Checklist
- [ ] `https://www.solesum.com` responds HTTP 200 with strict CSP, HSTS, `X-Frame-Options: DENY`, COOP, CORP
- [ ] `https://www.solesum.com/sitemap.xml` and `/robots.txt` return HTTP 200
- [ ] `https://www.solesum.com/1c6f24c29e9041998d234ecda124cc4f.txt` returns IndexNow key
- [ ] `https://www.solesum.com/.well-known/security.txt` returns RFC 9116 disclosure file
- [ ] `npm run test:tax` and `npm run test:security` pass 100%
