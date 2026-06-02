# Security Specification & Threat Model (TDD)

This specification defines the validation invariants and threat scenarios for the UKM Musik Nutasi Firebase backend.

## 1. Data Invariants

- **ID Sanity**: Every document ID must strictly match alphanumeric/hyphen patterns, preventing string injection attacks. Max ID length: 128 characters.
- **Member Integrity**: A registered member profile must contain a valid NIM (between 5 and 30 chars), non-empty name, select role, real phone number, and a valid email.
- **Schedule Integrity**: Event status can only transition between valid enumerations or be locked when finished. Dates must conform to formatting.
- **Inventory & Borrowing Consistency**:
  - Only instruments in `Tersedia` status can be borrowed.
  - Return logs must match existing inventory IDs.
  - Immutables like `createdAt`, `borrowDate`, `borrowerNim` cannot be changed after creation.
- **Pillars of Hardened Rules**: All data fields (types, numeric ranges, string lengths, enums) are validated inside the rules engine.

---

## 2. The "Dirty Dozen" Terrorist Payloads (Must be Denied)

We define 12 malicious payloads designed to crack the integrity of the data store:

### 1. The ID Poison Vector (Path Injection)
- **Path**: `/members/SOME_MASSIVE_1MB_STRING_JUNK_####`
- **Payload**: `{ "name": "Hack" }`
- **Result**: `Permission Denied` (invalid ID character pattern and size)

### 2. Privilege Self-Escalation (Shadow Writing)
- **Path**: `/members/m-123`
- **Payload**: `{ "id": "m-123", "name": "SpongeBob", "nim": "210512", "phone": "08122", "email": "bob@gmail.com", "role": "Ketua", "status": "Aktif", "joinedDate": "2026-06-02", "instrument": "Guitar", "GHOST_ACCESS_LEVEL": "GOD" }`
- **Result**: `Permission Denied` (Ghost/Shadow fields present, failed list key size constraint)

### 3. Client Timestamp Hijacking
- **Path**: `/schedules/s-99`
- **Payload**: `{ "id": "s-99", "title": "Gigs Latihan", "type": "Latihan Rutin", "dateTime": "2020-01-01", "location": "Studio", "description": "Latihan", "status": "Akan Datang", "createdAt": "1999-12-31" }`
- **Result**: `Permission Denied` (Requires `request.time` server verification or strict date constraints if date-based is checked)

### 4. Spammed Text Field (DDoS / Wallet Drain)
- **Path**: `/documents/doc-huge`
- **Payload**: `{ "id": "doc-huge", "title": "A".repeat(10000), "type": "Notulensi Rapat", "date": "2026-06-02", "content": "B".repeat(50000), "authorName": "Hack", "tags": [] }`
- **Result**: `Permission Denied` (Violates maximum string length boundaries)

### 5. Rogue Member Registration (No Auth Match)
- **Path**: `/members/mem-another-user`
- **Payload**: `{ "id": "mem-another-user", "name": "Fake Name", "nim": "12345", "role": "Ketua", "phone": "081", "email": "spoof@gmail.com", "joinedDate": "2026-06-02", "status": "Aktif", "instrument": "Drum" }`
- **Result**: `Permission Denied` (If checking current user or email verification constraints)

### 6. Invalid Status Shortcut (Enum Hijacking)
- **Path**: `/inventory/item-1`
- **Payload**: `{ "id": "item-1", "name": "Fender Bass", "brand": "Fender", "type": "Elektrik", "condition": "SUPER_DUPER_NEW", "status": "Dipinjam", "registeredDate": "2026-06-02" }`
- **Result**: `Permission Denied` (Violates Condition Enum values)

### 7. Relational Orphan Hijacking (Invalid Loan Log)
- **Path**: `/borrowingLogs/log-1`
- **Payload**: `{ "id": "log-1", "inventoryId": "nonexistent-id", "inventoryName": "Fender", "borrowerName": "A", "borrowerNim": "123", "borrowerPhone": "081", "borrowDate": "2026-06-02", "returnDeadline": "2026-06-09", "status": "Aktif" }`
- **Result**: `Permission Denied` (Fails `exists()` check of inventory asset)

### 8. Immutable Borrow Date Update
- **Path**: `/borrowingLogs/log-1`
- **Payload**: New values attempting to rewrite `borrowDate` to a week earlier after registration.
- **Result**: `Permission Denied` (Mutating immutable key rejected)

### 9. Illegal Anonymous Read of PII Data
- **Request**: Read operation on `/members` without active JWT claims.
- **Result**: `Permission Denied` (Requires verified signed-in state)

### 10. Tag Injection Flooding
- **Path**: `/documents/doc-tags`
- **Payload**: Unbounded array list of 5000 items in the `tags` field.
- **Result**: `Permission Denied` (Violates list size limit `data.tags.size() <= 10`)

### 11. Blank Sheet Injection
- **Path**: `/documents/doc-empty`
- **Payload**: `{ "id": "doc-empty", "title": "", "type": "Notulensi Rapat", "date": "2026-06-02", "content": "", "authorName": "", "tags": [] }`
- **Result**: `Permission Denied` (Fails string minimum length validators `size() >= 3`)

### 12. Alert Spat Poisoning
- **Path**: `/notifications/notif-1`
- **Payload**: `{ "id": "notif-1", "title": "Danger", "message": "Critical Alert", "type": "schedule", "severity": "REALLY_BAD_HAX", "timestamp": "2026-06-02", "isRead": false }`
- **Result**: `Permission Denied` (Fails severity enum check)
