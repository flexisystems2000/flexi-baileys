import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');

test('extracts both supported LID/PN identity shapes from group participants', async () => {
  const source = await read('../lib/Socket/groups.js');
  assert.match(source, /isLidUser\(id\) && isPnUser\(participant\?\.phoneNumber\)/);
  assert.match(source, /isPnUser\(id\) && isLidUser\(participant\?\.lid\)/);
  assert.match(source, /mappings\.push\(\{ lid: id, pn: participant\.phoneNumber \}\)/);
  assert.match(source, /mappings\.push\(\{ lid: participant\.lid, pn: id \}\)/);
});

test('persists mappings from group metadata and participant update responses', async () => {
  const groups = await read('../lib/Socket/groups.js');
  const chats = await read('../lib/Socket/chats.js');
  assert.match(groups, /await sock\.storeLIDPNMappings\(mappings\)/);
  assert.match(groups, /await sock\.storeLIDPNMappings\(discoveredMappings\)/);
  assert.match(groups, /phoneNumber, lid, content: p/);
  assert.match(chats, /storeLIDPNMappings: pairs => signalRepository\.lidMapping\.storeLIDPNMappings\(pairs\)/);
});
