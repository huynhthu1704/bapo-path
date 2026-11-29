// Test double for src/data/promptApi.js (#95), used by src/store.jsx only (tests/e2e/fake/server.mjs): the same
// module, except that the staff-role read fails while window.__fake.failStaff is above 0.
import { getStaffRole as realGetStaffRole } from '../../../src/data/promptApi.js';

export * from '../../../src/data/promptApi.js';

export const getStaffRole = async (uid) => {
  const f = window.__fake;
  if (f && f.failStaff > 0) {
    f.failStaff -= 1;
    throw Object.assign(new Error('Failed to get document because the client is offline.'), { code: 'unavailable' });
  }
  return realGetStaffRole(uid);
};
