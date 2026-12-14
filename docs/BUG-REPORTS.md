# Bug reports

Found while building this suite.

- **Build:** `parasoft/parabank@sha256:975529f01d27dad4ebe18d9160a31cbf3f91b2f097c94d8c4f2bf3af68353e11`
- **Date:** December 2026
- **Environment:** local container; Chromium for UI defects

| ID                | Severity | Summary                                               | Automated |
| ----------------- | -------- | ----------------------------------------------------- | --------- |
| [PB-001](#pb-001) | Critical | Customer personal data is readable without signing in | Yes       |
| [PB-002](#pb-002) | Critical | Negative transfers are accepted                       | Yes       |
| [PB-003](#pb-003) | High     | Transfers can overdraw an account without limit       | Yes       |
| [PB-004](#pb-004) | Critical | A sub-cent transfer makes the account unreadable      | Yes       |
| [PB-005](#pb-005) | Low      | Protected page shows "internal error" after sign-out  | Yes       |
| [PB-006](#pb-006) | Medium   | Blank transfer amount gives "internal error"          | Yes       |
| [PB-007](#pb-007) | High     | Accounts cannot be created concurrently               | Script    |

The API examples use the seeded customer `john` / `demo` (customer 12212). Set:

```bash
API=http://127.0.0.1:8080/parabank/services/bank
```

## PB-001

**Customer personal data is readable without signing in** (Critical, security)

```bash
curl -H 'Accept: application/json' $API/customers/12212
```

- **Expected:** 401 or 403.
- **Actual:** 200 with name, address, phone number and SSN.
- **Impact:** anyone who can guess a numeric ID can collect customer data.

## PB-002

**Negative transfers are accepted** (Critical)

```bash
curl -X POST "$API/transfer?fromAccountId=12345&toAccountId=12456&amount=-50"
```

- **Expected:** rejected with a validation error.
- **Actual:** 200 "Successfully transferred"; money moves in the reverse direction.
  The web form also accepts `-20` and shows "Transfer Complete!".
- **Impact:** a user can pull money out of the destination account.

## PB-003

**Transfers can overdraw an account without limit** (High)

```bash
curl -X POST "$API/transfer?fromAccountId=12345&toAccountId=12456&amount=1000000"
```

- **Expected:** rejected for insufficient funds.
- **Actual:** accepted; the source balance goes far below zero.

## PB-004

**A sub-cent transfer makes the account unreadable** (Critical)

```bash
curl -X POST "$API/transfer?fromAccountId=12345&toAccountId=12456&amount=0.001"
curl -i $API/accounts/12345
```

- **Expected:** the transfer is rejected.
- **Actual:** the transfer succeeds, then every read of the account returns 500.
  The server logs `ArithmeticException: Rounding necessary`.
- **Impact:** permanent loss of access to the account until data is repaired.

## PB-005

**Protected page shows "internal error" after sign-out** (Low)

1. Sign in, then select **Log Out**.
2. Open `/parabank/overview.htm`.

- **Expected:** redirect to sign-in, or a "please sign in" message.
- **Actual:** "An internal error has occurred and has been logged." The server logs
  a missing `userSession`.

## PB-006

**Blank transfer amount gives "internal error"** (Medium)

1. Sign in and open **Transfer Funds**.
2. Leave **Amount** empty (or type `abc`) and select **Transfer**.

- **Expected:** a field message asking for a valid amount.
- **Actual:** "An internal error has occurred and has been logged."

## PB-007

**Accounts cannot be created concurrently** (High)

```bash
npm run repro:pb007
```

- **Expected:** 10 simultaneous account openings all succeed.
- **Actual:** several fail with 400 (5 or 6 of 10 in each measured round). The
  server logs a duplicate primary key on the `ACCOUNT` table.
- **Impact:** customers see failures under ordinary concurrent use.
