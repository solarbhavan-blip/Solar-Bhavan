# Solar Bhavan Security Specification (Phase 0)

## Data Invariants
1. Public visitors can read only non-PII public property information (`settings`, `floors`, `companies`, `media`), and only `published == true` records in `news` and `events`.
2. Public visitors can create `enquiries` strictly with `status == 'New'`, server timestamp `createdAt == request.time`, and empty admin-only fields (`notes`, `contactHistory`, `followUpDate`). They cannot read, list, update, or delete any enquiry.
3. Public visitors can create `eventRegistrations` only if the referenced `events/{eventId}` exists. Only admins can read or delete registrations.
4. `investorDocs` containing confidential property/financial/legal documentation are strictly restricted: `admin` can read all; `authorizedInvestors` (with `active == true` and `email_verified == true`) can read only `accessLevel == 'authorized'`.
5. Only verified administrators (`request.auth.token.email == 'solarbhavan@gmail.com'` with `email_verified == true`, or an existing `/admins/{uid}` doc) can mutate public content, manage CRM enquiries, manage investor allowlists, or manage documents.

## Dirty Dozen Verification Cases
1. Unauthenticated read on `/enquiries` -> DENIED
2. Unauthenticated list on `/eventRegistrations` -> DENIED
3. Public enquiry create with `status: 'Converted'` -> DENIED
4. Public enquiry create with shadow field `isVerified: true` -> DENIED
5. Public enquiry create with forged client timestamp -> DENIED
6. Public enquiry create with 5KB message -> DENIED
7. Unverified email spoofing `solarbhavan@gmail.com` -> DENIED
8. Non-admin reading `/investorDocs` with `accessLevel: 'admin'` -> DENIED
9. Non-admin modifying `/floors/ground` availability -> DENIED
10. Event registration pointing to nonexistent `eventId` -> DENIED
11. Admin updating enquiry `createdAt` or `funnel` (immutable) -> DENIED
12. Path traversal / oversized ID (`>128` chars) -> DENIED
