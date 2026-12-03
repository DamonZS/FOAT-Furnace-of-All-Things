(async (targets) => {
  await document.fonts.ready;

  function srgb(color) {
    const match = /^rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)$/.exec(color);
    return match && { channels: match.slice(1, 4).map(Number), alpha: Number(match[4] ?? 1) };
  }

  function luminance({ channels }) {
    const weights = [0.2126, 0.7152, 0.0722];
    return channels.reduce((result, channel, index) => {
      const value = channel / 255;
      const linear = value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      return result + weights[index] * linear;
    }, 0);
  }

  function textContrast(element, textStyle) {
    const hasText = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
    const foreground = srgb(textStyle.color);
    if (!hasText || !element.getClientRects().length || textStyle.visibility !== 'visible' || foreground?.alpha !== 1) return null;

    let background;
    for (let current = element; current; current = current.parentElement) {
      const style = current === element ? textStyle : getComputedStyle(current);
      if (style.opacity !== '1' || style.mixBlendMode !== 'normal' || style.filter !== 'none') return null;
      if (background) continue;
      if (style.backgroundImage !== 'none' || style.backgroundClip === 'text' || style.backdropFilter !== 'none') return null;
      const color = srgb(style.backgroundColor);
      if (!color || (color.alpha !== 0 && color.alpha !== 1)) return null;
      if (color.alpha === 1) background = color;
    }
    if (!background) return null;

    const lightness = [luminance(foreground), luminance(background)];
    const ratio = (Math.max(...lightness) + 0.05) / (Math.min(...lightness) + 0.05);
    const size = Number.parseFloat(textStyle.fontSize);
    const isBold = Number(textStyle.fontWeight) >= 700;
    const minimum = size >= 24 || (size >= 18.66 && isBold) ? 3 : 4.5;
    return { ratio: Number(ratio.toFixed(3)), minimum, pass: ratio >= minimum };
  }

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
      textContrast: textContrast(element, style),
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
