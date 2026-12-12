# Calcolatore

PWA di Tommaso Mastrobattista: unità, valute, scale di disegno, studio di funzione e calcoli statici.

I file dell'app sono in `public/`. Il deploy su Cloudflare avviene con Wrangler (`wrangler.jsonc`, Worker `calcolatore`, soli file statici).

Le icone binarie sono in `icons-b64/` come testo base64 e vengono rigenerate in `public/` da `scripts/decode-icons.mjs` durante la build.
Comando di build/deploy su Cloudflare: `node scripts/decode-icons.mjs && npx wrangler deploy`

Deploy automatico Cloudflare collegato a GitHub (ramo main).
