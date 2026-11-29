import katex from 'katex';

// Read the public, BOK-derived answer archive on demand. Do not vendor its corpus.
const revision = 'ec628f04ebb110aa5f2a5d01e0a4ab784e0c213c';
const roots = [
  'https://raw.githubusercontent.com/eze-root/408/' + revision + '/typst/',
  'https://cdn.jsdelivr.net/gh/eze-root/408@' + revision + '/typst/'
];
const cache = new Map<string, Promise<string>>();
type NodeRecord = { kind?: string; value?: string; children?: NodeRecord[]; block?: boolean; path?: string; ordered?: boolean; items?: NodeRecord[][]; rows?: NodeRecord[][][]; top?: NodeRecord[]; bottom?: NodeRecord[]; cells?: Array<{x: number; y: number; colspan?: number; rowspan?: number; header?: boolean; children?: NodeRecord[]}> };

function safePath(path: string): string {
  if (!/^(?:answers|assets\/answers)\/[A-Za-z0-9_./-]+$/.test(path) || path.split('/').includes('..')) throw new Error('Invalid archive path');
  return path;
}

function getText(path: string): Promise<string> {
  path = safePath(path);
  const existing = cache.get(path);
  if (existing) return existing;
  const request = (async () => {
    for (const root of roots) {
      try {
        const result = await fetch(root + path, { signal: AbortSignal.timeout(12000) });
        if (result.ok) return await result.text();
      } catch { /* try the second public host */ }
    }
    throw new Error('Answer archive unavailable');
  })();
  cache.set(path, request);
  request.catch(() => cache.delete(path));
  return request;
}

export function getAnswerSection(markdown: string, number: number): string {
  let current = -1;
  let inFence = false;
  const lines: string[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    if (!inFence) {
      const heading = /^##\s+(\d+)\.\s*(.*)$/.exec(line);
      if (heading) {
        if (current === number) break;
        current = Number(heading[1]);
        if (current === number && heading[2]) lines.push(heading[2]);
        continue;
      }
    }
    if (current === number) lines.push(line);
    if (/^\s*~~~|^\s*\x60\x60\x60/.test(line)) inFence = !inFence;
  }
  return lines.join('\n').trim();
}

function element(tag: string, parent: HTMLElement, text?: string): HTMLElement {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  parent.append(node);
  return node;
}

function math(parent: HTMLElement, value: string, display = false): void {
  const node = element(display ? 'div' : 'span', parent);
  try { katex.render(value, node, { throwOnError: false, displayMode: display, trust: false }); }
  catch { node.textContent = value; }
}

// A limited safe renderer: all external strings become text or KaTeX, not HTML.
function inline(parent: HTMLElement, text: string): void {
  const pattern = /(\x60[^\x60\n]+\x60|\*\*[^*\n]+\*\*|\$[^$\n]+\$)/g;
  let start = 0;
  for (const match of text.matchAll(pattern)) {
    const pos = match.index ?? 0;
    parent.append(document.createTextNode(text.slice(start, pos)));
    const value = match[0];
    if (value.startsWith('$')) math(parent, value.slice(1, -1));
    else if (value.startsWith('**')) element('strong', parent, value.slice(2, -2));
    else element('code', parent, value.slice(1, -1));
    start = pos + value.length;
  }
  parent.append(document.createTextNode(text.slice(start)));
}

function renderMarkdown(parent: HTMLElement, source: string): void {
  const lines = source.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (!line.trim()) continue;
    if (/^\s*(?:\x60\x60\x60|~~~)/.test(line)) {
      const code: string[] = [];
      while (++i < lines.length && !/^\s*(?:\x60\x60\x60|~~~)/.test(lines[i])) code.push(lines[i]);
      element('code', element('pre', parent), code.join('\n'));
    } else if (line.trim().startsWith('$$')) {
      const parts = [line.trim().slice(2)];
      if (!parts[0].endsWith('$$')) {
        while (++i < lines.length) {
          parts.push(lines[i]);
          if (lines[i].trim().endsWith('$$')) break;
        }
      }
      math(parent, parts.join('\n').replace(/\$\$\s*$/, ''), true);
    } else if (/^\s*\|/.test(line)) {
      const table = element('table', element('div', parent));
      while (i < lines.length && /^\s*\|/.test(lines[i])) {
        const row = lines[i].trim().replace(/^\||\|$/g, '').split('|');
        if (!row.every(cell => /^\s*:?-+:?\s*$/.test(cell))) {
          const tr = element('tr', table);
          for (const cell of row) inline(element('td', tr), cell.trim());
        }
        i++;
      }
      i--;
    } else {
      const heading = /^#{1,6}\s+(.*)$/.exec(line);
      const target = element(heading ? 'h4' : 'p', parent);
      inline(target, heading ? heading[1] : line);
    }
  }
}

async function renderNodes(parent: HTMLElement, nodes: NodeRecord[]): Promise<void> {
  for (const n of nodes) {
    if (!n || typeof n !== 'object') continue;
    const children = n.children ?? [];
    switch (n.kind) {
      case 'text': parent.append(document.createTextNode(String(n.value ?? ''))); break;
      case 'group': await renderNodes(parent, children); break;
      case 'p': await renderNodes(element('p', parent), children); break;
      case 'heading': await renderNodes(element('h4', parent), children); break;
      case 'strong': await renderNodes(element('strong', parent), children); break;
      case 'sup': await renderNodes(element('sup', parent), children); break;
      case 'br': element('br', parent); break;
      case 'math': math(parent, String(n.value ?? '')); break;
      case 'code': element('code', n.block ? element('pre', parent) : parent, String(n.value ?? '')); break;
      case 'markdown': renderMarkdown(parent, String(n.value ?? '')); break;
      case 'include': if (n.path) renderMarkdown(parent, await getText(n.path)); break;
      case 'image': {
        if (!n.path) break;
        const path = safePath(n.path);
        const image = document.createElement('img');
        image.alt = '参考解析配图';
        image.loading = 'lazy';
        image.src = roots[0] + path;
        image.addEventListener('error', () => { image.src = roots[1] + path; }, { once: true });
        parent.append(image);
        break;
      }
      case 'list': {
        const list = element(n.ordered ? 'ol' : 'ul', parent);
        for (const item of n.items ?? []) await renderNodes(element('li', list), item);
        break;
      }
      case 'table': {
        const table = element('table', parent);
        const rows = new Map<number, NonNullable<NodeRecord['cells']>>();
        for (const cell of n.cells ?? []) {
          if (!rows.has(cell.y)) rows.set(cell.y, []);
          rows.get(cell.y)?.push(cell);
        }
        for (const [, cells] of [...rows].sort((a, b) => a[0] - b[0])) {
          const tr = element('tr', table);
          for (const cell of cells.sort((a, b) => a.x - b.x)) {
            const td = document.createElement(cell.header ? 'th' : 'td');
            td.colSpan = Math.max(1, cell.colspan ?? 1);
            td.rowSpan = Math.max(1, cell.rowspan ?? 1);
            tr.append(td);
            await renderNodes(td, cell.children ?? []);
          }
        }
        break;
      }
      case 'matrix': {
        const table = element('table', parent);
        table.classList.add('inline-answer-matrix');
        for (const row of n.rows ?? []) {
          const tr = element('tr', table);
          for (const cell of row) await renderNodes(element('td', tr), cell);
        }
        break;
      }
      case 'fraction': {
        const fraction = element('span', parent);
        fraction.className = 'inline-answer-fraction';
        await renderNodes(element('span', fraction), n.top ?? []);
        await renderNodes(element('span', fraction), n.bottom ?? []);
        break;
      }
      default: await renderNodes(parent, children); break;
    }
  }
}

export async function render408InlineAnswer(target: HTMLElement, year: number, number: number): Promise<void> {
  if (!Number.isInteger(year) || year < 2009 || year > 2026 || !Number.isInteger(number) || number < 1 || number > 47) throw new Error('Invalid exam question');
  const panel = document.createElement('div');
  panel.className = 'inline-408-answer';
  if (number <= 40 || year >= 2025) {
    const path = number <= 40 && year <= 2024 ? 'answers/choices/' + year + '.md' : 'answers/' + year + '.md';
    const section = getAnswerSection(await getText(path), number);
    if (!section) throw new Error('No explanation for this question');
    if (number <= 40 && /^[ABCD]$/.test(section)) {
      element('p', panel, '参考资料仅收录选择题答案，暂无逐步解析。');
    } else {
      renderMarkdown(panel, section);
    }
  } else {
    const archive = JSON.parse(await getText('answers/' + year + '.json')) as {year: string; answers: Array<{number: number; nodes: NodeRecord[]}>};
    if (String(archive.year) !== String(year)) throw new Error('Mismatched answer year');
    const answer = archive.answers.find(item => item.number === number);
    if (!answer?.nodes?.length) throw new Error('No explanation for this question');
    await renderNodes(panel, answer.nodes);
  }
  if (!panel.textContent?.trim() && !panel.querySelector('img')) throw new Error('Empty explanation');
  const attribution = element('p', panel, '参考解析：eze-root/408 整理（BOK408 等资料来源）；第三方资料，非官方判分，尚未逐题核对。');
  attribution.className = 'inline-408-answer-source';
  target.append(panel);
}

export function mount408InlineAnswer(details: HTMLDetailsElement, target: HTMLElement, year: number, number: number): void {
  let loaded = false;
  let pending = false;
  const load = async () => {
    if (!details.open || loaded || pending) return;
    pending = true;
    target.replaceChildren();
    element('p', target, '正在载入本题解析…');
    try {
      const result = document.createElement('div');
      await render408InlineAnswer(result, year, number);
      target.replaceChildren(result);
      loaded = true;
    } catch {
      target.replaceChildren();
      element('p', target, '本题解析暂时未能载入，请重试。');
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = '重新加载解析';
      retry.addEventListener('click', () => void load());
      target.append(retry);
    } finally { pending = false; }
  };
  details.addEventListener('toggle', () => void load());
  if (details.open) void load();
}
