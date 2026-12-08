# Danilo Ojeda’s Twin Cities commercial real estate portfolio

This React, TypeScript, and Vite site presents Danilo’s Twin Cities commercial property analyses and WYN Group contact details. The studies cover redevelopment at Burnsville Center, storefront access at Asia Mall in Eden Prairie, and customer traffic between floors at Asia Village in Blaine.

The AI work section includes WYN Intelligence, Neurospark Marketing and MicroCommit. Both video walkthroughs play on request and include captions.

## Local preview

```sh
npm run dev -- --host 127.0.0.1 --port 5178 --strictPort
```

Open [the local preview](http://127.0.0.1:5178/). The email and phone links open the visitor’s own applications.

## Verification

```sh
npm run build
npm run lint
node qa-flight.mjs
```

The browser check uses the running local preview. Set `QA_URL` to check another local server. It verifies study links and disclosures, contact destinations, responsive layouts, metadata, and the legal routes. The screenshots are saved in `.firecrawl/qa-brokerage/`.
