// Cross-question dependencies verified against the original-paper archive (2009–2025)
// and the 2026 recovered paper. Keep the shared stem separate from answer content.
const prerequisites: Readonly<Record<string, readonly number[]>> = {
  '2014-43': [42],
  '2014-45': [44],
  '2015-44': [43],
  '2017-44': [43],
  '2017-45': [43, 44],
  '2018-45': [44],
  '2019-46': [45],
  '2023-44': [43],
  '2024-44': [43],
  '2025-44': [43],
  '2026-44': [43]
};

export function get408Prerequisites(year: number, number: number): readonly number[] {
  return prerequisites[year + '-' + number] ?? [];
}

type ContextConfig = {
  year: number;
  number: number;
  assetBase: string;
  manifest: Record<string, string>;
  coverage?: Record<string, { complete?: boolean }>;
  getStem: (number: number) => string | undefined;
  renderStem: (target: HTMLElement, text: string) => void;
};

export function append408QuestionContext(article: HTMLElement, config: ContextConfig): void {
  const refs = get408Prerequisites(config.year, config.number);
  if (!refs.length) return;
  const details = document.createElement('details');
  details.className = 'question408-context';
  details.open = true;
  const summary = document.createElement('summary');
  summary.textContent = '本题所需前置题面 · ' + refs.map(n => '第' + n + '题').join('、');
  details.append(summary);
  const hint = document.createElement('p');
  hint.className = 'question408-context-hint';
  hint.textContent = '以下为前题共享的条件、程序、图表及题面，不含答案；直接阅读即可，不必返回前题。';
  details.append(hint);
  for (const number of refs) {
    const heading = document.createElement('h4');
    heading.textContent = config.year + '年 · 第' + number + '题（共享题面）';
    details.append(heading);
    const key = config.year + '-' + number;
    const path = config.manifest[key];
    const audit = config.coverage?.[key];
    const stem = config.getStem(number);
    const original = typeof path === 'string' && /\.webp$/i.test(path);
    const crop = original && audit?.complete === true;
    const body = document.createElement('div');
    body.className = 'question408-context-text';
    if (stem) config.renderStem(body, stem);
    else body.textContent = '该前题文字题面暂无数据，请以原卷图片为准。';
    if (!crop) {
      const warning = document.createElement('p');
      warning.className = 'question408-context-hint';
      warning.textContent = '前题原图完整性未通过检查，已保留文字题面和可用配图。';
      details.append(warning, body);
    }
    if (path) {
      const figure = document.createElement('figure');
      const link = document.createElement('a');
      link.href = config.assetBase + '/' + path + (audit ? '?v=full2' : '');
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const image = document.createElement('img');
      image.alt = config.year + '年第' + number + '题共享' + (original ? '原卷题面' : '重绘配图');
      image.loading = 'lazy';
      image.decoding = 'async';
      link.append(image);
      figure.append(link);
      const caption = document.createElement('figcaption');
      caption.textContent = crop ? '前题完整原卷截图 · 点击放大' : '前题参考图 · 点击放大';
      figure.append(caption);
      details.append(figure);
      if (crop) {
        const fallback = document.createElement('details');
        const title = document.createElement('summary');
        title.textContent = '查看前题文字题面';
        fallback.append(title, body);
        details.append(fallback);
        image.addEventListener('error', () => {
          figure.hidden = true;
          fallback.open = true;
          title.textContent = '前题图片加载失败 · 文字题面';
        }, { once: true });
      }
      image.src = link.href;
    }
  }
  article.append(details);
}
