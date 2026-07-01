import postcssHtml from 'postcss-html';

export default {
  extends: ['stylelint-config-standard'],
  overrides: [
    {
      files: ['**/*.html'],
      customSyntax: postcssHtml(),
    },
  ]
};
