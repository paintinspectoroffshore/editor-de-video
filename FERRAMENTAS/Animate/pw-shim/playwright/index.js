// Calço: usa o playwright do CarrosselVivo e o Chromium headless já baixado (versão pode diferir da esperada).
const path = require('path'), fs = require('fs'), os = require('os');
const real = require(path.join(__dirname, '..', '..', '..', 'CarrosselVivo', 'node_modules', 'playwright'));
const base = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'ms-playwright');
function acharExe() {
  if (!fs.existsSync(base)) return undefined;
  for (const d of fs.readdirSync(base).filter((n) => n.startsWith('chromium_headless_shell-')).sort().reverse()) {
    const exe = path.join(base, d, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe');
    if (fs.existsSync(exe)) return exe;
  }
}
const exe = acharExe();
const launch0 = real.chromium.launch.bind(real.chromium);
real.chromium.launch = (o = {}) => launch0(exe && !o.executablePath ? { ...o, executablePath: exe } : o);
module.exports = real;
