/* Prove di «Il rene capito davvero»: node apps/kidney-explained/tests/run.mjs  (dist/ servita su BASE; LG=it|en, SHOT=cartella) */
import { run } from '../../guide/tests/care.mjs';
import { figure } from './figure.mjs';
await run('kidney-explained', x => figure(x, 18));
