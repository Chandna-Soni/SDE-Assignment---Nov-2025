const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];
  ranges.sort((a, b) => a[0] - b[0]);
  const merged = [ranges[0]];
 
 
  for (let i = 1; i < ranges.length; i++) {
    const [currStart, currEnd] = ranges[i];
    const lastRange = merged[merged.length - 1];
    const [lastStart, lastEnd] = lastRange;
    
    if (currStart <= lastEnd + threshold) {
      lastRange[1] = Math.max(lastEnd, currEnd);
    } else {
      merged.push([currStart, currEnd]);
    }
  }
  
  return merged;
};

module.exports = { mergeTimeRanges };
