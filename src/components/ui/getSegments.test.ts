import { describe, expect, it } from 'vitest'
import { getSegments } from './getSegments'

describe('getSegments', () => {
  it('marks steps up to and including the current one as active', () => {
    expect(getSegments(4, 1)).toEqual([true, false, false, false])
    expect(getSegments(4, 3)).toEqual([true, true, true, false])
    expect(getSegments(4, 4)).toEqual([true, true, true, true])
  })

  it('clamps a current step below 1 to the first step', () => {
    expect(getSegments(4, 0)).toEqual([true, false, false, false])
    expect(getSegments(4, -3)).toEqual([true, false, false, false])
  })

  it('clamps a current step above the total to the last step', () => {
    expect(getSegments(4, 9)).toEqual([true, true, true, true])
  })

  it('treats a total below 1 as a single step', () => {
    expect(getSegments(0, 1)).toEqual([true])
    expect(getSegments(-2, 5)).toEqual([true])
  })

  it('ignores fractions and non-numbers', () => {
    expect(getSegments(3.7, 2.2)).toEqual([true, true, false])
    expect(getSegments(Number.NaN, Number.NaN)).toEqual([true])
  })
})
