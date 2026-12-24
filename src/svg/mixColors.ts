const HEX_COLOR = /^#[0-9a-f]{6}$/i;

const toChannels = (color: string): number[] => {
  if (!HEX_COLOR.test(color)) throw new Error(`Not a hex colour: ${color}`);
  return [1, 3, 5].map((start) => Number.parseInt(color.slice(start, start + 2), 16));
};

/**
 * Mixes two hex colours. `share` is how much of the first one is used, from 0 to 1.
 * Every shade on the page comes from here, so four colours are enough to change the whole look.
 */
export function mixColors(first: string, second: string, share: number): string {
  const back = toChannels(second);
  const mixed = toChannels(first).map((value, index) =>
    Math.round(value * share + (back[index] ?? 0) * (1 - share)),
  );
  return `#${mixed.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
}

const getLuminance = (color: string): number => {
  const [red = 0, green = 0, blue = 0] = toChannels(color).map((value) => {
    const part = value / 255;
    return part <= 0.04045 ? part / 12.92 : ((part + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};

/** The WCAG contrast between two colours, from 1 to 21. Text needs at least 4.5. */
export function getContrast(first: string, second: string): number {
  const [low = 0, high = 0] = [getLuminance(first), getLuminance(second)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
}
