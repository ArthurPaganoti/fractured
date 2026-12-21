import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import unicorn from "eslint-plugin-unicorn";
import prettier from "eslint-config-prettier";

const noCommentsRule = {
  meta: {
    type: "suggestion",
    messages: {
      forbidden: "Comments are not allowed.",
    },
    schema: [],
  },
  create(context) {
    return {
      Program() {
        for (const comment of context.sourceCode.getAllComments()) {
          context.report({ loc: comment.loc, messageId: "forbidden" });
        }
      },
    };
  },
};

const projectPlugin = {
  rules: {
    "no-comments": noCommentsRule,
  },
};

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    plugins: {
      project: projectPlugin,
      unicorn,
    },
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: "off",
    },
    rules: {
      "project/no-comments": "error",
      "unicorn/name-replacements": [
        "error",
        {
          checkFilenames: false,
          allowList: {
            generateStaticParams: true,
          },
        },
      ],
      "unicorn/filename-case": [
        "error",
        {
          cases: {
            kebabCase: true,
            pascalCase: true,
          },
        },
      ],
      "@typescript-eslint/naming-convention": [
        "error",
        {
          selector: "default",
          format: ["camelCase"],
          leadingUnderscore: "forbid",
          trailingUnderscore: "forbid",
        },
        {
          selector: "variable",
          format: ["camelCase", "PascalCase", "UPPER_CASE"],
        },
        {
          selector: "function",
          format: ["camelCase", "PascalCase"],
        },
        {
          selector: "typeLike",
          format: ["PascalCase"],
        },
        {
          selector: "import",
          format: ["camelCase", "PascalCase"],
        },
        {
          selector: ["objectLiteralProperty", "objectLiteralMethod", "typeProperty"],
          format: null,
        },
      ],
    },
  },
  prettier,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "playwright-report/**",
    "test-results/**",
    ".lighthouseci/**",
    "next-env.d.ts",
  ]),
]);
