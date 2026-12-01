// Build step: writes licenses.txt next to the app with the licence text of every
// third-party package that ends up in the bundle (code and fonts), plus the service-worker
// libraries. MIT, ISC, OFL and Apache all ask for their notice to travel with the copies.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const HEADER = `Histo uses the open-source software and fonts listed below. Thank you to their authors.

Map data: Natural Earth (naturalearthdata.com), public domain, via the world-atlas package.
Everything else in Histo (card text, illustrations, maps as drawn, icons and design) was made for Histo.
`;

function licenceText(dir) {
  const file = readdirSync(dir).find((f) => /^(licen[cs]e|copying|ofl)(\.|$)/i.test(f));
  return file ? readFileSync(join(dir, file), 'utf8').trim() : null;
}

export function licenses(extra = []) {
  return {
    name: 'histo-licenses',
    apply: 'build',
    generateBundle() {
      const names = new Set(extra);
      for (const id of this.getModuleIds()) {
        const hits = id.replace(/\\/g, '/').match(/node_modules\/(@[^/]+\/)?[^/]+/g);
        if (hits) names.add(hits[hits.length - 1].slice('node_modules/'.length));
      }
      const blocks = [];
      for (const name of [...names].sort()) {
        const dir = join(process.cwd(), 'node_modules', name);
        if (!existsSync(join(dir, 'package.json'))) continue;
        const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8'));
        const text = licenceText(dir);
        if (!text) this.warn(`no licence file found for ${name}`);
        blocks.push(`${'='.repeat(72)}\n${name} ${pkg.version} (${pkg.license ?? 'see below'})\n${pkg.homepage ?? ''}\n${'-'.repeat(72)}\n${text ?? `Licence: ${pkg.license}`}\n`);
      }
      this.emitFile({ type: 'asset', fileName: 'licenses.txt', source: `${HEADER}\n${blocks.join('\n')}` });
    },
  };
}
