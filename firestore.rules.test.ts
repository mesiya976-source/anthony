/**
 * Security Rules Specification Verification Harness for AASH LOFT PESALAI, MANNAR
 * Documents and verifies the Dirty Dozen adversarial payloads against DRAFT_firestore.rules / firestore.rules.
 */

export interface AdversarialTestCase {
  id: number;
  name: string;
  collectionPath: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  auth: { uid: string; email: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED' | 'ALLOWED';
  enforcedByRule: string;
}

export const dirtyDozenPayloads: AdversarialTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated Pigeon Create',
    collectionPath: '/pigeons/pigeon-001',
    operation: 'create',
    auth: null,
    payload: { nameEn: 'Blue Comet', priceLkr: 15000 },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isAdmin() requires request.auth != null',
  },
  {
    id: 2,
    name: 'Non-Admin Signed-In User Create',
    collectionPath: '/pigeons/pigeon-002',
    operation: 'create',
    auth: { uid: 'visitor-1', email: 'visitor@example.com', email_verified: true },
    payload: { nameEn: 'Unauthorized Bird', priceLkr: 12000 },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isAdmin() rejects non-admin email without /admins/{uid}',
  },
  {
    id: 3,
    name: 'Unverified Admin Email Spoof',
    collectionPath: '/pigeons/pigeon-003',
    operation: 'create',
    auth: { uid: 'spoof-1', email: 'mesiya976@gmail.com', email_verified: false },
    payload: { nameEn: 'Spoofed Bird', priceLkr: 12000 },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isVerifiedUser() enforces request.auth.token.email_verified == true',
  },
  {
    id: 4,
    name: 'Self-Assigned Admin Escalation',
    collectionPath: '/admins/visitor-1',
    operation: 'create',
    auth: { uid: 'visitor-1', email: 'visitor@example.com', email_verified: true },
    payload: { email: 'visitor@example.com', displayName: 'Fake Admin', addedBy: 'visitor-1' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'match /admins/{adminId} allows create only if isAdmin()',
  },
  {
    id: 5,
    name: 'Shadow / Ghost Field Injection',
    collectionPath: '/pigeons/pigeon-005',
    operation: 'create',
    auth: { uid: 'owner-1', email: 'mesiya976@gmail.com', email_verified: true },
    payload: { nameEn: 'Test', ghostField: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidPigeonCreate() enforces data.keys().hasOnly([...])',
  },
  {
    id: 6,
    name: 'Identity Spoofing on Create',
    collectionPath: '/pigeons/pigeon-006',
    operation: 'create',
    auth: { uid: 'owner-1', email: 'mesiya976@gmail.com', email_verified: true },
    payload: { createdBy: 'another-uid' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidPigeon() checks data.createdBy == request.auth.uid',
  },
  {
    id: 7,
    name: 'Immutable Field Tampering on Update',
    collectionPath: '/pigeons/pigeon-007',
    operation: 'update',
    auth: { uid: 'owner-1', email: 'mesiya976@gmail.com', email_verified: true },
    payload: { createdBy: 'new-uid' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'affectedKeys().hasOnly([...]) excludes createdBy and createdAt',
  },
  {
    id: 8,
    name: 'Client-Spoofed Timestamp',
    collectionPath: '/pigeons/pigeon-008',
    operation: 'create',
    auth: { uid: 'owner-1', email: 'mesiya976@gmail.com', email_verified: true },
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'incoming().createdAt == request.time && incoming().updatedAt == request.time',
  },
  {
    id: 9,
    name: 'Value Poisoning (Invalid Status / Negative Price)',
    collectionPath: '/pigeons/pigeon-009',
    operation: 'update',
    auth: { uid: 'owner-1', email: 'mesiya976@gmail.com', email_verified: true },
    payload: { status: 'free', priceLkr: -500 },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: "isValidPigeon() enforces status in ['available', 'sold'] and priceLkr >= 0",
  },
  {
    id: 10,
    name: 'Oversized String Exhaustion',
    collectionPath: '/pigeons/pigeon-010',
    operation: 'update',
    auth: { uid: 'owner-1', email: 'mesiya976@gmail.com', email_verified: true },
    payload: { descriptionEn: 'A'.repeat(5000) },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'isValidPigeon() enforces descriptionEn.size() <= 1200',
  },
  {
    id: 11,
    name: 'Malformed Document ID Poisoning',
    collectionPath: '/pigeons/bad$id!with@invalid*chars',
    operation: 'create',
    auth: { uid: 'owner-1', email: 'mesiya976@gmail.com', email_verified: true },
    payload: { nameEn: 'Bad ID' },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: "isValidId(pigeonId) enforces ^[a-zA-Z0-9_\\-]+$ and <= 128 chars",
  },
  {
    id: 12,
    name: 'Admin Directory Scraping',
    collectionPath: '/admins/owner-1',
    operation: 'get',
    auth: { uid: 'visitor-1', email: 'visitor@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    enforcedByRule: 'match /admins/{adminId} restricts get and list strictly to isAdmin()',
  },
];
