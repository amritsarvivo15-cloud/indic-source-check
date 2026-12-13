# indic-source-check

[NiXant Labs](https://github.com/amritsarvivo15-cloud) · JavaScript · MIT

Catch wrong or stale Gita citations and unsupported quotes in AI responses.
Node.js 22 or 24. No dependencies, API keys, model calls or scripture corpus.
All sample responses are synthetic.

## Try it offline

From this directory run

```sh
npm test
npm run example
```

The example intentionally reports `['missing_source', 'wrong_source']` for
गीता २.४७ paired with गीता ६.२६. Correcting the attachment gives `[]`.

## Use in another app

Place this folder next to your ES module and run the following with Node.

```js
import assert from 'node:assert/strict'
import { check } from './indic-source-check/index.js'

const issues = check({
  question: 'गीता २.४७ समझाएँ',
  available: true,
  citations: ['bg:2.47'],
  answer: 'Synthetic explanation.',
  quotes: [],
  previous: ['bg:6.26'],
  topicChanged: true
})
assert.deepEqual(issues, [])
```

Map your retrieval result to `available` independently of the model.
Pass every displayed source as a labeled ID in `citations`, all quoted spans
in `quotes`, and the rendered plain text in `answer`. Extract IDs from URLs first.
Set `topicChanged` in your conversation harness and supply the earlier
citations in `previous`. A follow-up on the same topic can omit both.

## Interpret failures

- `missing_source` means a requested, available reference was not attached.
- `wrong_source` flags another verse in the response or source list.
- `stale_source` flags a prior citation after a topic change unless explicitly requested again.
- `unverified_source` and `unsupported_quote` flag references or quoted text after retrieval failure.

Only single-reference requests are supported. Use Gita, गीता or BG with
ASCII or Devanagari digits and a dot or colon. Multiple requested references
and malformed citation entries throw errors. References in prose count even
in disclaimers. Quote punctuation, Markdown blocks and double danda are
heuristics. Supply structured quotes to catch unmarked text. This checker
cannot verify translations, detect all hallucinations or infer topic changes.

## Report a reproducible issue

Run the tests, then map one synthetic turn from your own app. Open a GitHub
issue with Node version, minimal synthetic input, expected and actual flags,
and the impact. Keep credentials, chat logs and copyrighted text out.
For a fix, add a failing regression test first and link the issue in the PR.

MIT licensed. See LICENSE.
