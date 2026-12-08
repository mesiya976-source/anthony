# Security Specification — AASH LOFT PESALAI, MANNAR

## 1. Data Invariants
1. **Admin-Only Mutations**: Only verified administrators (`request.auth.token.email_verified == true` and either the bootstrapped owner email `mesiya976@gmail.com` or an existing `/admins/{uid}` record) may create, update, or delete documents in `/pigeons`, `/site_content`, or `/admins`.
2. **Public Storefront Catalog**: `/pigeons` and `/site_content` contain zero private user PII and are readable by storefront visitors so customers in Sri Lanka can browse listings without signing in.
3. **Admin Directory Isolation**: `/admins/{adminId}` is strictly inaccessible (`read` and `write`) to non-admins and unauthenticated users, preventing role enumeration or self-promotion.
4. **Immutable Provenance & Server Timestamps**: `createdBy` and `createdAt` on `/pigeons` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
5. **Strict Schema & Size Bounds**: Every string field enforces `.size()` limits matching `firebase-blueprint.json`, `priceLkr` is bounded `[0, 10000000]`, `category` is strictly `'racing' | 'fancy'`, and `status` is strictly `'available' | 'sold'`.
6. **Path Variable Hardening**: All single-document operations validate `isValidId()` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Pigeon Create**: Anonymous user sends POST to `/pigeons/p1` -> `PERMISSION_DENIED`.
2. **Non-Admin Signed-In User Create**: Authenticated non-admin user (`visitor@example.com`, verified) tries to create `/pigeons/p2` -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: User with `email == 'mesiya976@gmail.com'` and `email_verified == false` attempts write -> `PERMISSION_DENIED`.
4. **Self-Assigned Admin Escalation**: Non-admin authenticated user attempts to write `/admins/{theirUid}` -> `PERMISSION_DENIED`.
5. **Shadow / Ghost Field Injection**: Admin sends pigeon create with extra field `isFeaturedHack: true` -> `PERMISSION_DENIED` via `hasOnly()`.
6. **Identity Spoofing on Create**: Admin attempts to set `createdBy: 'other-uid'` instead of `request.auth.uid` -> `PERMISSION_DENIED`.
7. **Immutable Field Tampering on Update**: Admin attempts to change `createdAt` or `createdBy` during update -> `PERMISSION_DENIED`.
8. **Client-Spoofed Timestamp**: Admin sends `updatedAt: '2020-01-01T00:00:00Z'` instead of `serverTimestamp()` (`request.time`) -> `PERMISSION_DENIED`.
9. **Value Poisoning (Invalid Status / Negative Price)**: Admin attempts update with `status: 'free'` or `priceLkr: -500` -> `PERMISSION_DENIED`.
10. **Oversized String Exhaustion**: Admin sends `descriptionEn` with 5,000 characters (> 1,200 limit) -> `PERMISSION_DENIED`.
11. **Malformed Document ID Poisoning**: Request targets `/pigeons/invalid$id@with!chars` or 300-char ID -> `PERMISSION_DENIED`.
12. **Admin Directory Scraping**: Non-admin attempts `get` or `list` on `/admins` -> `PERMISSION_DENIED`.
