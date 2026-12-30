// Descifra el plan para editarlo. La salida va a una carpeta temporal privada y se borra al terminar.
//
//   d=$(mktemp -d) && chmod 700 "$d"
//   PLAN_CLAVE=<clave> node herramientas/descifrar-plan.mjs plan.cifrado.json "$d/plan.json"
//
// Después de editar, se vuelve a cifrar con la misma clave usando cifrar-plan.mjs.
import { readFile, writeFile } from 'node:fs/promises';
import { webcrypto as crypto } from 'node:crypto';

const [entrada, salida] = process.argv.slice(2);
if (!entrada || !salida || !process.env.PLAN_CLAVE) {
  console.error('Uso: PLAN_CLAVE=<clave> node herramientas/descifrar-plan.mjs plan.cifrado.json /carpeta/privada/plan.json');
  process.exit(1);
}

const sobre = JSON.parse(await readFile(entrada, 'utf8'));
const clave = await crypto.subtle.importKey('raw', Buffer.from(process.env.PLAN_CLAVE, 'base64url'), { name: 'AES-GCM' }, false, ['decrypt']);
const plano = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: Buffer.from(sobre.iv, 'base64url') }, clave, Buffer.from(sobre.datos, 'base64url'));
await writeFile(salida, new TextDecoder().decode(plano), { mode: 0o600 });
