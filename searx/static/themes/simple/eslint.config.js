/* SPDX-License-Identifier: AGPL-3.0-or-later */

const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 2021,
      sourceType: 'script',
      globals: {
        ...globals.browser,
        ...globals.es2021,
        ...globals.node,
      },
    },
    rules: {
      // ESLint 8 did not report unused catch bindings, keep that behaviour
      "no-unused-vars": ["error", { "caughtErrors": "none" }],
      "indent": ["error", 2],
      "keyword-spacing": ["error", { "before": true, "after": true }],
      "no-trailing-spaces": 2,
      "space-before-function-paren": ["error", "always"],
      "space-infix-ops": "error",
      "comma-spacing": ["error", { "before": false, "after": true }],
      "brace-style": ["error", "1tbs", { "allowSingleLine": true }],
      "curly": ["error", "multi-line"],
      "block-spacing": ["error", "always"],
      "dot-location": ["error", "property"],
      "key-spacing": ["error", { "beforeColon": false, "afterColon": true }],
      "spaced-comment": ["error", "always", {
        "line": { "markers": ["*package", "!", "/", ",", "="] },
        "block": { "balanced": true, "markers": ["*package", "!", ",", ":", "::", "flow-include"], "exceptions": ["*"] }
      }]
    },
  },
];
