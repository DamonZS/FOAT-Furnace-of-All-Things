(async (targets) => {
  await document.fonts.ready;

  const fields = [
    'display', 'position', 'z-index', 'overflow-x', 'overflow-y',
    'grid-template-columns', 'gap', 'padding', 'border-radius',
    'color', 'background-color', 'border-color', 'opacity', 'box-shadow',
    'font-family', 'font-size', 'font-weight', 'line-height', 'letter-spacing',
  ];
  const regions = Object.entries(targets).map(([id, selector]) => {
    const matches = document.querySelectorAll(selector);
    if (matches.length !== 1) return { id, selector, matches: matches.length };

    const element = matches[0];
    const { x, y, width, height } = element.getBoundingClientRect();
    const style = getComputedStyle(element);
    return {
      id,
      selector,
      matches: 1,
      rect: { x, y, width, height },
      scroll: {
        clientWidth: element.clientWidth,
        clientHeight: element.clientHeight,
        scrollWidth: element.scrollWidth,
        scrollHeight: element.scrollHeight,
      },
      style: Object.fromEntries(fields.map((field) => [field, style.getPropertyValue(field)])),
    };
  });
  return {
    viewport: { width: innerWidth, height: innerHeight, dpr: devicePixelRatio, scrollX, scrollY },
    regions,
  };
})
