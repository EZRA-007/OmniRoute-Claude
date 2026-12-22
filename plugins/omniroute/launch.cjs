const {spawn} = require('node:child_process');
const win = process.platform === 'win32';
const child = spawn(win ? 'cmd.exe' : 'omniroute',
  win ? ['/d','/c','omniroute --mcp'] : ['--mcp'], {
    stdio:'inherit', windowsHide:true,
    env:{...process.env, OMNIROUTE_BASE_URL:process.env.OMNIROUTE_BASE_URL || 'http://localhost:20128'}
  });
child.on('error', err => {console.error('Check OmniRoute CLI installation',err.message); process.exitCode=1;});
child.on('exit', code => {process.exitCode=code ?? 1;});
for (const sig of ['SIGINT','SIGTERM']) process.on(sig,()=>child.kill());
