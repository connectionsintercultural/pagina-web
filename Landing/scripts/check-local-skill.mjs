import { spawn } from 'node:child_process';
import { resolve } from 'node:path';
import { createInterface } from 'node:readline';

const root = resolve(process.argv[2] ?? '..');
const codex = process.argv[3] ?? 'codex';
const child = spawn(codex, ['app-server', '--listen', 'stdio://'], { cwd: root, stdio: ['pipe', 'pipe', 'pipe'] });
const send = message => child.stdin.write(JSON.stringify(message) + '\n');
child.stderr.pipe(process.stderr);
child.stdin.on('error', error => console.error(error.message));

const timeout = setTimeout(() => {
  child.kill();
  console.error('No se recibió confirmación de skills/list.');
  process.exitCode = 1;
}, 15000);

const lines = createInterface({ input: child.stdout });
lines.on('line', line => {
  const message = JSON.parse(line);
  if (message.id === 1 && message.result) {
    send({ method: 'initialized' });
    send({ id: 2, method: 'skills/list', params: { cwds: [root], forceReload: true } });
  }
  if (message.id !== 2) return;
  clearTimeout(timeout);
  child.stdin.end();
  const entries = message.result?.data?.flatMap(item => item.skills ?? []) ?? [];
  const skill = entries.find(entry => entry.name === 'emil-design-eng');
  console.log(JSON.stringify(skill ?? message.error ?? message.result?.data, null, 2));
  if (!skill?.enabled || !skill.path.includes('.agents')) process.exitCode = 1;
});
child.on('exit', code => {
  clearTimeout(timeout);
  if (code) process.exitCode = code;
});

send({ id: 1, method: 'initialize', params: { clientInfo: { name: 'fic-skill-verification', version: '1.0' } } });
