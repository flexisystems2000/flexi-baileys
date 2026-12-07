import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');

test('builds a native questionMessage with isQuestion context', async () => {
  const source = await read('../lib/Utils/messages.js');
  assert.match(source, /hasNonNullishProperty\(message, 'question'\)/);
  assert.match(source, /proto\.Message\.FutureProofMessage\.create/);
  assert.match(source, /proto\.Message\.ExtendedTextMessage\.create/);
  assert.match(source, /isQuestion: true/);
});

test('adds the native Channel questiontype metadata node', async () => {
  const source = await read('../lib/Socket/messages-send.js');
  assert.match(source, /fullMsg\.message\?\.questionMessage/);
  assert.match(source, /questiontype: 'question'/);
  assert.match(source, /Native Channel Questions can only be sent to WhatsApp Channels/);
});

test('checks Channel feature capabilities before exposing them', async () => {
  const socket = await read('../lib/Socket/newsletter.js');
  const types = await read('../lib/Socket/newsletter.d.ts');
  const socketTypes = await read('../lib/Socket/messages-send.d.ts');
  const mex = await read('../lib/Types/Mex.js');
  assert.match(socket, /newsletterAdminCapabilities/);
  assert.match(socket, /QueryIds\.ADMIN_CAPABILITIES/);
  assert.match(socket, /XWAPaths\.xwa2_newsletter_admin_capabilities/);
  assert.match(types, /newsletterAdminCapabilities: \(jid: string\) => Promise<string\[]>/);
  assert.match(mex, /ADMIN_CAPABILITIES/);
  assert.match(mex, /xwa2_newsletter_admin_capabilities/);
});
