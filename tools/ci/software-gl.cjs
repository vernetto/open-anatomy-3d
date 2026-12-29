/* Loaded with NODE_OPTIONS=--require in CI, where there is no graphics card: the tests ask Chrome for the GPU
   (--use-angle=gl and the WSL driver d3d12); here the same launch goes to the software renderer instead. */
const { chromium } = require('playwright-core');
const launch = chromium.launch.bind(chromium);
chromium.launch = (o = {}) => {
  const gl = (o.args || []).some(a => a.startsWith('--use-angle')), args = (o.args || []).filter(a => !a.startsWith('--use-gl') && !a.startsWith('--use-angle'));
  const env = { ...(o.env || process.env) }; delete env.GALLIUM_DRIVER; delete env.NODE_OPTIONS;
  return launch({ ...o, env, args: gl ? [...args, '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] : args });
};
