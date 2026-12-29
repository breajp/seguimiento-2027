// Cifra el plan con AES-GCM de 256 bits para publicarlo en el repo sin que se pueda leer.
//
//   node herramientas/cifrar-plan.mjs plan.json plan.cifrado.json
//
// Imprime la clave una sola vez. El link personal es
// https://breajp.github.io/seguimiento-2027/#plan=<clave>
// La clave no se guarda en ningún archivo ni se sube al repo. Para volver a cifrar
// con la misma clave, pasala en la variable PLAN_CLAVE.
import { readFile, writeFile } from 'node:fs/promises';
import { webcrypto as crypto } from 'node:crypto';

const [entrada, salida] = process.argv.slice(2);
if (!entrada || !salida) {
  console.error('Uso: node herramientas/cifrar-plan.mjs plan.json plan.cifrado.json');
  process.exit(1);
}

const b64url = (bytes) => Buffer.from(bytes).toString('base64url');
const texto = await readFile(entrada, 'utf8');
JSON.parse(texto);

const crudo = process.env.PLAN_CLAVE ? Buffer.from(process.env.PLAN_CLAVE, 'base64url') : crypto.getRandomValues(new Uint8Array(32));
if (crudo.length !== 32) {
  console.error('PLAN_CLAVE tiene que ser una clave de 32 bytes en base64url.');
  process.exit(1);
}
const clave = await crypto.subtle.importKey('raw', crudo, { name: 'AES-GCM' }, false, ['encrypt']);
const iv = crypto.getRandomValues(new Uint8Array(12));
const cifrado = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, clave, new TextEncoder().encode(texto));

await writeFile(salida, `${JSON.stringify({ v: 1, iv: b64url(iv), datos: b64url(new Uint8Array(cifrado)) })}\n`);
if (!process.env.PLAN_CLAVE) console.log(b64url(crudo));
