module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    'react/prop-types': 'off',
    // Ignore unknown props used by @react-three/fiber / Three.js
    "react/no-unknown-property": [
      "error",
      {
        "ignore": [
          "attach",
          "count",
          "array",
          "itemSize",
          "sizeAttenuation",
          "depthWrite",
          "blending",
          "vertexColors",
          "transparent",
          "opacity",
          "args"
        ]
      }
    ],
  },
}
