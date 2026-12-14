/** Ranks icons for a search: the name first, then its tags, then its category. */
export function searchIcons(icons, query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return icons;
  const score = (icon) => {
    let total = 0;
    for (const word of words) {
      if (icon.n === word) total += 100;
      else if (icon.n.startsWith(word)) total += 40;
      else if (icon.n.includes(word)) total += 20;
      else if (icon.t.some((tag) => tag.includes(word))) total += 10;
      else if (icon.c.includes(word)) total += 4;
      else return 0;
    }
    return total;
  };
  return icons
    .map((icon) => [icon, score(icon)])
    .filter(([, s]) => s > 0)
    .sort((a, b) => b[1] - a[1])
    .map(([icon]) => icon);
}
