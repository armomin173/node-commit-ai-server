const MAX_CHARS = 12000;

export const cleanDiff = (diff) => {
  if (!diff) return "";

  if (diff.length > MAX_CHARS) {
    return diff.slice(0, MAX_CHARS);
  }

  return diff;
};
