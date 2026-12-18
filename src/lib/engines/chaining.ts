// Relationship chaining (notes section 9.2): moving N houses ahead is Start + N - 1 (the starting house is
// counted), wrapping around the 16-house cycle. House 1 is added at the very end by the Yes/No step.
export function advanceHouse(start: number, n: number): number {
  if (!Number.isInteger(start) || start < 1 || start > 16) throw new Error(`Start house must be 1-16, got ${start}`);
  if (!Number.isInteger(n) || n < 1 || n > 16) throw new Error(`Step must be 1-16, got ${n}`);
  return ((start + n - 2) % 16) + 1;
}

export interface ChainResult {
  /** Every house visited, starting with `start`. */
  path: number[];
  final: number;
}

export function resolveChain(start: number, steps: number[]): ChainResult {
  const path = [start];
  for (const n of steps) path.push(advanceHouse(path[path.length - 1], n));
  return { path, final: path[path.length - 1] };
}
