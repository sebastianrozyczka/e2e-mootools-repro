import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

type Route = { readonly type: string; readonly body: string };

const mootools = await readFile(new URL('./vendor/mootools-core-1.6.0.js', import.meta.url), 'utf8');

const page = (head: string): string => `<!doctype html>
<html>
  <head>${head}</head>
  <body>
    <label>Name <input></label>
    <ul><li>a</li><li>b</li></ul>
  </body>
</html>
`;

const routes: ReadonlyMap<string, Route> = new Map([
  ['/plain', { type: 'text/html', body: page('') }],
  ['/replaced-document', { type: 'text/html', body: page('<script>window.Document = function Document() {};</script>') }],
  ['/mootools', { type: 'text/html', body: page('<script src="/mootools-core-1.6.0.js"></script>') }],
  ['/mootools-core-1.6.0.js', { type: 'text/javascript', body: mootools }],
]);

createServer((request, response) => {
  const route = routes.get(request.url ?? '');
  if (route === undefined) {
    response.writeHead(404).end();
    return;
  }
  response.writeHead(200, { 'content-type': route.type }).end(route.body);
}).listen(Number(process.env.PORT), '127.0.0.1');
