// Loads content.txt and builds SITE_CONTENT. Edit content.txt, not this file.
const CONTENT_KEYS = new Set([
  'name', 'school', 'degree', 'gpa', 'expected', 'text',
  'id', 'title', 'images', 'tags', 'description', 'keyDetail', 'technical', 'ps',
  'note', 'footer', 'cover',
  'email1', 'email2', 'phone', 'github', 'githubUrl',
]);
const LIST_KEYS = new Set(['images', 'tags']);

function parseContent(raw) {
  const blocks = [];
  let block = null;
  let key = null;

  raw.replace(/\r/g, '').split('\n').forEach(line => {
    if (/^\s*#/.test(line)) return;
    const section = line.match(/^\s*\[([^\]]+)\]\s*$/);
    if (section) {
      block = { type: section[1].trim().toLowerCase(), data: {} };
      blocks.push(block);
      key = null;
      return;
    }
    if (!block) return;
    const kv = line.match(/^([A-Za-z0-9]+):\s?(.*)$/);
    if (kv && CONTENT_KEYS.has(kv[1])) {
      key = kv[1];
      block.data[key] = kv[2];
      return;
    }
    if (key) block.data[key] += (block.data[key] ? '\n' : '') + line;
  });

  blocks.forEach(b => {
    for (const k in b.data) {
      b.data[k] = b.data[k].trim();
      if (LIST_KEYS.has(k)) {
        b.data[k] = b.data[k] ? b.data[k].split(',').map(s => s.trim()).filter(Boolean) : [];
      }
    }
  });

  const one = type => (blocks.find(b => b.type === type) || { data: {} }).data;
  const all = type => blocks.filter(b => b.type === type).map(b => b.data);
  const software = one('software');

  return {
    name: one('site').name || '',
    about: one('about').text || '',
    education: one('education'),
    projects: all('project'),
    softwareProjects: {
      note: software.note || '',
      footer: software.footer || '',
      items: all('software project'),
    },
    books: all('book'),
    contact: one('contact'),
  };
}

const SITE_CONTENT_READY = fetch('content.txt', { cache: 'no-cache' })
  .then(r => r.text())
  .then(parseContent);
