// O(log n)

export default function binary_search(
  haystack: number[],
  needle: number
): boolean {
  let lo = 0;
  let hi = haystack.length;

  do {
    const m = Math.floor(lo + (hi - lo) / 2);
    const v = haystack[m];

    if (v === needle) return true;

    if (v > needle) {
      hi = m; // set mid to hi, excluding the mid number, e.g mid number - 1.
    }

    if (v < needle) {
      lo = m + 1; // don't need to look from the mid number.
    }
  } while (lo < hi);

  return false;
}

// [lo, hi)
// hi is exclusive
// lo is inclusive
