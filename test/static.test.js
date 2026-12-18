'use strict';

const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const net = require('node:net');
const path = require('node:path');
const { after, before, test } = require('node:test');

const root = path.join(__dirname, '..');
let server;
let origin;

async function reservePort() {
  const listener = net.createServer();
  await new Promise((resolve, reject) => {
    listener.once('error', reject);
    listener.listen(0, '127.0.0.1', resolve);
  });
  const port = listener.address().port;
  await new Promise(resolve => listener.close(resolve));
  return port;
}

before(async () => {
  const port = await reservePort();
  origin = 'http://127.0.0.1:' + port;
  server = spawn(process.execPath, [path.join(root, 'server.js')], {
    cwd: root,
    env: { ...process.env, PORT: String(port) },
    stdio: ['ignore', 'pipe', 'pipe']
  });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('server start timeout')), 8000);
    server.stdout.on('data', chunk => {
      if (String(chunk).includes('localhost')) {
        clearTimeout(timer);
        resolve();
      }
    });
    server.once('error', reject);
    server.once('exit', code => {
      clearTimeout(timer);
      reject(new Error('server exited early: ' + code));
    });
  });
});

after(() => {
  if (server && !server.killed) server.kill('SIGTERM');
});

test('serves index.html', async () => {
  const response = await fetch(origin + '/');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Controle de Pedidos/);
  assert.match(html, /firebase-config\.js/);
  assert.match(html, /firebasejs/);
});

test('serves firebase-config.js', async () => {
  const response = await fetch(origin + '/firebase-config.js');
  assert.equal(response.status, 200);
  const body = await response.text();
  assert.match(body, /FIREBASE_CONFIG/);
  assert.match(body, /pedidos-marketplace/);
});

test('firestore.rules exists and scopes to user path', () => {
  const rules = fs.readFileSync(path.join(root, 'firestore.rules'), 'utf8');
  assert.match(rules, /users\/\{userId\}\/lancamentos/);
  assert.match(rules, /isValidLancamento/);
  assert.match(rules, /isOwner/);
});

test('legacy SQLite API is gone', async () => {
  const response = await fetch(origin + '/api/health');
  // Static server falls back to index.html for unknown paths
  assert.equal(response.status, 200);
  const text = await response.text();
  assert.doesNotMatch(text, /"ok"\s*:\s*true/);
  assert.match(text, /Controle de Pedidos/);
});
