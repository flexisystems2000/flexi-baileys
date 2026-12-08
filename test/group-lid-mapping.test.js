import test from 'node:test';
import assert from 'node:assert/strict';
import { extractLIDPNMappingsFromParticipants } from '../lib/Socket/groups.js';

test('extracts and preserves LID/phone-number pairs from group metadata', () => {
  const mappings = extractLIDPNMappingsFromParticipants([
    { id: '123456789012345@lid', phoneNumber: '2348012345678@s.whatsapp.net' },
    { id: '2348098765432@s.whatsapp.net', lid: '987654321098765@lid' },
    { id: '2348000000000@s.whatsapp.net' },
    { id: '123456789012345@lid' },
    { id: 'invalid-id', phoneNumber: 'not-a-jid' }
  ]);

  assert.deepEqual(mappings, [
    { lid: '123456789012345@lid', pn: '2348012345678@s.whatsapp.net' },
    { lid: '987654321098765@lid', pn: '2348098765432@s.whatsapp.net' }
  ]);
});

test('returns an empty mapping list when no paired identities are available', () => {
  assert.deepEqual(extractLIDPNMappingsFromParticipants([]), []);
  assert.deepEqual(extractLIDPNMappingsFromParticipants(undefined), []);
});
