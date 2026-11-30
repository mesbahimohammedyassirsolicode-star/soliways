const fs = require('fs');
const path = require('path');

for (const [file, pageId] of [
  ['index.html', 'https://www.soli-ways.online/#webpage'],
  ['en.html', 'https://www.soli-ways.online/en#webpage'],
]) {
  const filePath = path.join(__dirname, '..', 'frontend', file);
  const html = fs.readFileSync(filePath, 'utf8');
  const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (!match) throw new Error(`No JSON-LD found in ${file}`);
  const data = JSON.parse(match[1]);
  const isEnglish = file === 'en.html';
  const graph = data['@graph'];
  const page = graph.find((node) => node['@id'] === pageId);
  const event = graph.find((node) => node['@type'] === 'Event');
  const soliways = graph.find((node) => node['@id'] === 'https://www.soli-ways.online/#organization');
  if (!page || !event || !soliways) throw new Error(`Required Organization/WebPage/Event entity missing in ${file}`);

  delete soliways.alternateName;
  soliways.description = isEnglish
    ? 'SOLIWAYS is the organizer of SOLIWAYS 2027, a technology event focused on digital technologies and knowledge sharing in Tangier, Morocco.'
    : 'SOLIWAYS organise SOLIWAYS 2027, un événement consacré aux technologies numériques et au partage des connaissances à Tanger, au Maroc.';

  event.url = 'https://www.soli-ways.online/';
  event.location = { '@id': 'https://www.soli-ways.online/#solicode-venue' };
  page.mentions = [
    { '@id': 'https://www.soli-ways.online/#solicode' },
    { '@id': 'https://www.soli-ways.online/#artvot' },
  ];

  for (const entity of [
    {
      '@type': 'Place',
      '@id': 'https://www.soli-ways.online/#solicode-venue',
      name: 'SOLICODE',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tangier',
        addressCountry: 'MA',
      },
      sameAs: 'https://solicode.co/',
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.soli-ways.online/#solicode',
      name: 'SOLICODE',
      url: 'https://solicode.co/',
      description: isEnglish
        ? 'An organization listed in the SOLIWAYS 2027 Partners section and the event venue in Tangier, Morocco.'
        : 'Une organisation présentée dans la section Partenaires de SOLIWAYS 2027 et le lieu de l’événement à Tanger, au Maroc.',
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.soli-ways.online/#artvot',
      name: 'Artvot',
      url: 'https://artvot.com/',
      description: isEnglish
        ? 'An organization listed in the SOLIWAYS 2027 Partners section.'
        : 'Une organisation présentée dans la section Partenaires de SOLIWAYS 2027.',
    },
  ]) {
    const existing = graph.findIndex((node) => node['@id'] === entity['@id']);
    if (existing === -1) graph.push(entity);
    else graph[existing] = entity;
  }

  const ids = graph.map((node) => node['@id']).filter(Boolean);
  if (new Set(ids).size !== ids.length) throw new Error(`Duplicate JSON-LD @id in ${file}`);

  const updated = html.replace(match[0], `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n  </script>`);
  fs.writeFileSync(filePath, updated, 'utf8');
}

console.log('Updated Organization and Event entity references on both language pages.');
