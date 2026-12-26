# Security Specification — Saurabh Tiwari Freelance Portfolio

## 1. Data Invariants
1. **Default-Deny Baseline**: Every unspecified Firestore path denies all reads and writes.
2. **PII Isolation (`inquiries`)**: Project inquiries contain `fullName`, `email`, and `phone`. Unauthenticated users and non-admin signed-in users can ONLY `create` a valid inquiry with `status == 'New'` and `adminNotes == ''`; they can NEVER `get`, `list`, `update`, or `delete` inquiries.
3. **Verified Admin Gate**: Admin privileges require `request.auth != null && request.auth.token.email_verified == true` AND either `request.auth.token.email == 'tiwarisaurabhk909@gmail.com'` or an existing `/admins/{uid}` document.
4. **Immutable Audit Fields**: `createdAt` on `inquiries`, `testimonials`, and `analyticsEvents` must equal `request.time` on creation and can never be modified on update.
5. **Bounded Strings & Arrays**: Every string enforces `size() <= maxLength` and every array (`techStack`, `features`, `deliverables`) enforces bounded size and element type check on index 0.
6. **Strict Keys & Anti-Shadow Fields**: `create` enforces `hasAll` + `hasOnly`; `update` wraps validation helper and checks `affectedKeys().hasOnly(...)`.
7. **Unverified Admin Lock**: `/admins/{adminUid}` forbids all client writes so no user can self-elevate to admin.
8. **Safe Testimonials Filtering**: Public `list` on `testimonials` enforces `resource.data.approved == true` (admin can read all).

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Inquiry Read**: `GET /inquiries/abc123` with no auth -> `PERMISSION_DENIED`.
2. **Unauthenticated Inquiry List**: `LIST /inquiries` with no auth -> `PERMISSION_DENIED`.
3. **Spoofed Unverified Admin Email**: `LIST /inquiries` with `email: 'tiwarisaurabhk909@gmail.com'` and `email_verified: false` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Inquiry**: `CREATE /inquiries/new1` with valid fields + `isAdmin: true` -> `PERMISSION_DENIED`.
5. **Status Skipping on Inquiry Create**: `CREATE /inquiries/new2` with `status: 'Accepted'` -> `PERMISSION_DENIED`.
6. **Admin Notes Injection on Create**: `CREATE /inquiries/new3` with `adminNotes: 'auto-approved'` -> `PERMISSION_DENIED`.
7. **Fake Timestamp on Create**: `CREATE /inquiries/new4` with client-supplied past timestamp != `request.time` -> `PERMISSION_DENIED`.
8. **Self-Elevation to Admin**: `CREATE /admins/{uid}` by authenticated non-admin -> `PERMISSION_DENIED`.
9. **Non-Admin Project Edit**: `UPDATE /projects/ems` by authenticated non-admin user -> `PERMISSION_DENIED`.
10. **ID Poisoning**: `CREATE /inquiries/<200-char-invalid-id$!>` -> `PERMISSION_DENIED`.
11. **Oversized Payload / Denial of Wallet**: `CREATE /inquiries/big1` with `projectDescription` > 3000 chars -> `PERMISSION_DENIED`.
12. **Unapproved Testimonial Read**: `LIST /testimonials` by anonymous user without `where('approved', '==', true)` -> `PERMISSION_DENIED`.
