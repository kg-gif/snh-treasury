# Next session prompt — Risk Engine deploy + Login Phase 3

*Prepared by: Axel · CTO · 17 Jun 2026*

---

## Resuming the SNH Frontend Rebuild functional unit.

Read these files before doing anything:
- `SNH_BACKEND_TO_FRONTEND_HANDOFF.md` — check BF-002 status and new BF-017
- `SNH_FRONTEND_REBUILD_SPEC_v1.0.md` — current phase context
- `FUNCTIONAL_UNIT_README.md` — personas and sign-off rules

---

## State at session close — 17 Jun 2026

**Live and verified:**
- Exposure screen Phase 3 ✅
- Hedges screen Phase 3 ✅
- Execution screen Phase 3 ✅
- Counterparties screen Phase 3 ✅ (deployed 13 Jun 2026)
- Settings screen Phase 3 ✅ (deployed 13 Jun 2026)
- Documents screen Phase 3 ✅ (deployed 16 Jun 2026)

**Signed off, pending Axel deploy:**
- Risk Engine Phase 3 ✅ — full sign-off chain complete (Pixel/Cipher/Finn · Treasury/Lex/CEO MiniMe · 17 Jun 2026)

---

## TASK 1 — Deploy Risk Engine Phase 3 (do this first)

Push the following changed files to `main` and confirm Render deploy:

| File | Change |
|---|---|
| `frontend/src/utils/api.js` | Fallback URL corrected to `api.sumnohow.com`; `monteCarlo()` endpoint added |
| `frontend/src/services/monteCarloService.js` | Rewrote to `GET` with auth headers and `credentials: 'include'` |
| `frontend/src/components/ui/charts/FanChart.jsx` | Three non-overlapping confidence zones (IQR + tail); `showHeader` prop; height margins tightened |
| `frontend/src/components/screens/RiskEngine.jsx` | Monte Carlo tab wired to live BF-005 endpoint; exposure selector; KPI tiles; AI narrative |

**Sign-off reference:** `SIGNOFF_CEO_MINIME_RISKENGINE.md`

After deploy, verify on `birk-dashboard.onrender.com/rebuild`:
- Risk Engine → Monte Carlo tab loads without error
- Exposure selector populates
- KPI tiles show real values (note: GBP/USD spot will be 1.0000 until BF-017 is fixed — see below)
- Fan chart renders with three visible confidence bands

---

## TASK 2 — BF-017 (backend fix, same session if possible)

**Issue:** Monte Carlo endpoint returns `spot = 1.0000` for GBP/USD. The FX rate cache is not seeded for this pair. The silent fallback to 1.0 distorts the fan chart (budget line at 1.2500 sits far above the simulation bands, stretching the Y-axis and making the chart misleading).

**Required fix (backend):** Either:
- Seed GBP/USD into the rate cache on startup / first request, OR
- Return HTTP 422 when spot rate is unavailable rather than defaulting to 1.0

**Priority:** Must fix before external rollout. Accepted for internal staging as-is.

**Raised:** `SNH_BACKEND_TO_FRONTEND_HANDOFF.md` — BF-017 entry, 17 Jun 2026.

---

## TASK 3 — Login screen Phase 3 (blocked on BF-002)

Login and password reset are the only Phase 3 screens remaining.

**Before starting the Login port, confirm in DevTools:**
- Open `birk-dashboard.onrender.com` in Chrome
- DevTools → Network → filter `login`
- POST `/api/auth/login` → Response headers → look for `set-cookie: auth_token=...; HttpOnly`
- If present: BF-002 is deployed → proceed with Login Phase 3
- If absent: BF-002 is not yet live → do not start Login port

**If BF-002 is confirmed live**, the Login Phase 3 port involves:
1. Replace `localStorage.setItem('auth_token', ...)` with cookie-based flow (no JS token handling — the browser stores the HttpOnly cookie automatically)
2. Replace all `authHeaders()` calls with `credentials: 'include'` (already done on Risk Engine and Documents; audit remaining screens)
3. Remove `localStorage.getItem('auth_token')` from `authHeaders()` utility once all screens are migrated
4. Sign-off chain: Pixel → Cipher → Lex → CEO MiniMe → Axel deploys
5. Cipher must review the auth model change before build begins (per standing rule)

**If BF-002 is not yet live:** close the session after Task 1 and 2. Login waits.

---

## Open conditions register (carry-forward)

| ID | Description | Owner | Status |
|---|---|---|---|
| BF-002 | HttpOnly cookie migration — blocks Login port | Backend | ⚠️ Open |
| BF-016 | AI narrative forbidden-terms filter | Backend | ⚠️ Open |
| BF-017 | GBP/USD spot rate returns 1.0000 — silent fallback | Backend | ⚠️ Open (raised 17 Jun 2026) |
| L-R1 | AI narrative forbidden-terms (Lex) — must close before external rollout | Cross | ⚠️ Open |
| L-R2 | Raw API error surfaced in simulation error state — sanitise before external rollout | Frontend | ⚠️ Open |
| M-R1 | localStorage JWT auth — platform-wide, BF-002 resolves | Cross | ⚠️ Open |
| Condition 3 | Audit log atomic transaction gap | Backend | ⚠️ Open |

---

## Phase 3 port sequence — status

| Screen | Status |
|---|---|
| Exposure | ✅ Live |
| Hedges | ✅ Live |
| Execution | ✅ Live |
| Counterparties | ✅ Live |
| Settings | ✅ Live |
| Documents | ✅ Live |
| Risk Engine | ✅ Signed off — **deploy this session** |
| Login | ⏳ Pending BF-002 confirmation |
| Password reset | ⏳ Pending Login |

Phase 3 is one deploy and one backend confirmation away from being complete.

---

*Axel · CTO — prepared 17 Jun 2026*
