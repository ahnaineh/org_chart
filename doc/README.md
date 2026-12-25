# Documentation site

```sh
npm ci
npm start
```

Pages are in `docs/`. Every Dart block is a complete library, which
`dart tool/check_doc_examples.dart` analyzes against the package.

`dart tool/build_site.dart` builds the site together with the example gallery into
`doc/build`. Set `DOCS_URL` and `DOCS_BASE_URL` to host it somewhere else. The
"Publish documentation" workflow does the same and deploys it, when started by
hand.
