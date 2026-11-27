# Testing

Run the project checks from the repository root:

```bash
npm run check
npm test
```

The checks use Node's built-in syntax checker and test runner. They cover the health route, static response/security headers, basic keyboard and screen-reader affordances, assistant validation and demo fallback, omission of submitted form values from page summaries, extension manifest permissions, and unsupported methods.

A green CI run is a basic regression signal only. It is not a security audit, WCAG conformance report or substitute for testing with blind and low-vision people using real assistive technologies.
