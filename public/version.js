/* Unica fonte della versione dell'app: cambiala qui e si aggiorna ovunque
   (cache del service worker, registrazione del service worker).
   Gli asset statici (icone, CSS, JS) non hanno più ?v=... nell'HTML:
   index.html / sw.js / manifest restano no-cache, quindi una nuova versione
   viene sempre scaricata; il service worker usa questa versione per il nome
   della cache e ricarica gli asset in cache alla nuova installazione. */
var APP_VERSION = '2.2.5';
if (typeof window !== 'undefined') window.APP_VERSION = APP_VERSION;
