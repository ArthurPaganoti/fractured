const commitlintConfig = {
  extends: ["@commitlint/config-conventional"],
  parserPreset: {
    parserOpts: {
      headerPattern: /^((?:\p{Extended_Pictographic}\uFE0F?\u200D?)+) (\w+): (.+)$/u,
      headerCorrespondence: ["emoji", "type", "subject"],
    },
  },
  rules: {
    "scope-empty": [2, "always"],
    "body-empty": [2, "always"],
    "footer-empty": [2, "always"],
    "header-max-length": [2, "always", 72],
    "subject-case": [2, "always", "lower-case"],
  },
};

export default commitlintConfig;
