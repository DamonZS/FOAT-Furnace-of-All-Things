(async () => {
  await document.fonts.ready;

  const { documentElement: root } = document;
  const viewportWidth = root.clientWidth;
  const describe = (element) => element.id ? `#${element.id}` : element.localName;
  const isRendered = (element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility === 'visible';
  const findings = [];
  const report = (check, element) => findings.push({ check, target: describe(element) });

  if (!root.lang.trim()) report('missing-language', root);
  if (!document.title.trim()) report('missing-title', root);
  if (root.scrollWidth > viewportWidth + 1) report('page-horizontal-overflow', root);

  for (const element of document.querySelectorAll('[tabindex]')) {
    if (element.tabIndex > 0 && isRendered(element)) report('positive-tabindex', element);
  }
  for (const frame of document.querySelectorAll('iframe')) {
    if (isRendered(frame) && !frame.title.trim()) report('missing-frame-title', frame);
  }

  for (const element of document.querySelectorAll('img, video')) {
    if (!isRendered(element)) continue;
    if (element.localName === 'img') {
      if (!element.hasAttribute('alt')) report('missing-image-alt', element);
      if ((element.currentSrc || element.getAttribute('src')) && element.complete && !element.naturalWidth) {
        report('failed-image', element);
      }
    }
    if (element.localName === 'video' && element.error) report('failed-video', element);
  }

  return {
    viewport: { width: viewportWidth, height: root.clientHeight, dpr: devicePixelRatio },
    pageWidth: root.scrollWidth,
    reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
    findings,
  };
})()
