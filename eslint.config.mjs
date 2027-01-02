/* Lint of the hand-written code, inline scripts in the HTML pages included: npm run lint
   Only rules that point to real mistakes or to unsafe code; no style rules.
   no-undef and no-unused-vars are off because the modules are classic scripts that share globals from one file to the next. */
import globals from 'globals';

/* inline scripts of the pages, each at its own line: classic ones become *.js, type="module" ones *.mjs; data blocks are left out */
const html = {
  meta: { name: 'inline-scripts', version: '1' },
  preprocess: text => [...text.matchAll(/(<script\b([^>]*)>)([\s\S]*?)<\/script>/gi)].flatMap((m, i) => {
    const type = (m[2].match(/\btype\s*=\s*["']?([^"'\s>]+)/i) || [])[1] || '';
    if (/\bsrc\s*=/i.test(m[2]) || !m[3].trim() || !['', 'module', 'text/javascript'].includes(type)) return [];
    return [{ text: '\n'.repeat(text.slice(0, m.index + m[1].length).split('\n').length - 1) + m[3], filename: i + (type === 'module' ? '.mjs' : '.js') }];
  }),
  postprocess: lists => lists.flat(),
};

const errors = ['constructor-super', 'for-direction', 'getter-return', 'no-async-promise-executor', 'no-class-assign', 'no-compare-neg-zero', 'no-const-assign',
  'no-control-regex', 'no-debugger', 'no-delete-var', 'no-dupe-args', 'no-dupe-class-members', 'no-dupe-else-if', 'no-dupe-keys', 'no-duplicate-case', 'no-empty-pattern',
  'no-ex-assign', 'no-func-assign', 'no-global-assign', 'no-import-assign', 'no-invalid-regexp', 'no-loss-of-precision', 'no-misleading-character-class', 'no-obj-calls',
  'no-octal', 'no-setter-return', 'no-shadow-restricted-names', 'no-this-before-super', 'no-unexpected-multiline',
  'no-unreachable', 'no-unsafe-finally', 'no-unsafe-negation', 'no-unsafe-optional-chaining', 'no-unused-labels', 'no-useless-backreference', 'no-with', 'use-isnan', 'valid-typeof',
  /* unsafe code */ 'no-eval', 'no-implied-eval', 'no-new-func', 'no-script-url'];
const rules = { ...Object.fromEntries(errors.map(r => [r, 'error'])), 'no-self-assign': ['error', { props: false }] /* x.a = x.a runs a setter in bundled three.js */ };

/* files loaded with <script type="module"> or import */
const modules = ['apps/body/app.js', 'apps/bones/{app,scene,search}.js', 'apps/{cranium,elbow,hand,hip-fracture,jaw,joints,landmarks}/scene.js', 'apps/foramina/stage.js',
  'apps/guide/joint.js', 'apps/muscles/muscle.js', 'apps/peripheral-nerves/nerve.js', 'apps/circulation/vessel.js', 'apps/pulses/palp.js'];

export default [
  { ignores: ['dist/**', '**/vendor/**', '**/*.min.js', '**/node_modules/**', 'apps/{procedures,catheter}/js/model.*.js'] },
  { files: ['**/*.html'], processor: html },
  { files: ['**/*.js'], languageOptions: { sourceType: 'script', globals: globals.browser }, rules },
  { files: ['**/*.mjs', ...modules], languageOptions: { sourceType: 'module', globals: { ...globals.browser, ...globals.node } }, rules },
  /* tests and model builders run our own files outside the page */
  { files: ['apps/**/{tests,model}/**'], rules: { 'no-eval': 'off', 'no-new-func': 'off' } },
];
