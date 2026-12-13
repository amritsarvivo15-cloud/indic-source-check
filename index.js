// A single requested Gita reference per turn. Never infer trusted evidence from the reply.
export function references(text) {
  const normalized = text.replace(/[०-९]/gu, d => String(d.charCodeAt(0) - 2406))
  const pattern = /(?<![\p{L}\p{N}])(?:g[iī]t[aā]|गीता|bg)\s*:?\s*(\d+)\s*[.:]\s*(\d+)(?!\d)/giu
  return [...normalized.matchAll(pattern)].map(([, c, v]) => 'bg:' + Number(c) + '.' + Number(v))
}

export function check({question, citations, answer, quotes, available, previous = [], topicChanged = false}) {
  if (typeof question !== 'string' || typeof answer !== 'string' ||
      typeof available !== 'boolean' || typeof topicChanged !== 'boolean' ||
      ![citations, quotes, previous].every(a => Array.isArray(a) && a.every(x => typeof x === 'string'))) {
    throw new TypeError('Supply text, boolean flags and arrays of strings')
  }
  const [expected, extra] = references(question)
  if (extra) throw new RangeError('Only one requested verse is supported')
  const ids = list => list.map(value => {
    const refs = references(value)
    if (refs.length !== 1) throw new TypeError('Expected one labeled reference per citation')
    return refs[0]
  })
  const attached = ids(citations)
  const shown = [...attached, ...references(answer)]
  const old = ids(previous)
  const errors = []
  if (available && expected && !attached.includes(expected)) errors.push('missing_source')
  if (expected && shown.some(id => id !== expected)) errors.push('wrong_source')
  if (topicChanged && shown.some(id => id !== expected && old.includes(id))) errors.push('stale_source')
  if (!available) {
    if (shown.length) errors.push('unverified_source')
    if (quotes.some(q => q.trim()) || /“[^”]+”|"[^"]+"|‘[^’]+’|^\s*>\s*\S|॥/mu.test(answer)) {
      errors.push('unsupported_quote')
    }
  }
  return errors
}
