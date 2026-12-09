/**
 * Returns one entry per step: true when the step is completed or current.
 * `total` below 1 (or not a number) becomes 1; `current` is clamped to [1, total].
 * See data-model.md › State rules › StepProgress.
 */
export function getSegments(total: number, current: number): boolean[] {
  const safeTotal = Number.isFinite(total) ? Math.max(1, Math.floor(total)) : 1
  const wholeCurrent = Number.isFinite(current) ? Math.floor(current) : 1
  const safeCurrent = Math.min(safeTotal, Math.max(1, wholeCurrent))
  return Array.from({ length: safeTotal }, (_, index) => index < safeCurrent)
}
