import fs from 'fs';
import path from 'path';

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? 
      walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

const replacements = [
  [/bg-slate-50/g, 'bg-zinc-950'],
  [/bg-white/g, 'bg-zinc-900'],
  [/bg-slate-100/g, 'bg-zinc-800'],
  [/bg-slate-200/g, 'bg-zinc-700'],
  [/bg-slate-300/g, 'bg-zinc-600'],
  [/bg-slate-400/g, 'bg-zinc-500'],
  [/text-slate-600/g, 'text-zinc-400'],
  [/text-slate-700/g, 'text-zinc-300'],
  [/text-slate-500/g, 'text-zinc-500'],
  [/text-slate-900/g, 'text-white'], 
  [/text-white drop-shadow-md/g, 'text-white drop-shadow-2xl'],
  [/border-slate-200/g, 'border-zinc-800'],
  [/border-slate-300/g, 'border-zinc-700'],
  [/border-black\/5/g, 'border-white/5'],
  [/from-slate-50/g, 'from-zinc-950'],
  [/via-slate-50/g, 'via-zinc-950'],
  [/to-slate-50/g, 'to-zinc-950'],
  [/from-white/g, 'from-zinc-900'],
  [/from-slate-100/g, 'from-zinc-800'],
  [/to-white/g, 'to-zinc-900'],
  [/from-fuchsia-100/g, 'from-fuchsia-900/40'],
  [/via-violet-50\/50/g, 'via-violet-900/20'],
  [/border-fuchsia-200/g, 'border-fuchsia-900/30'],
  [/bg-black\/5/g, 'bg-white/20'],
  [/text-slate-600 font-bold uppercase/g, 'text-zinc-400 font-bold uppercase'],
  [/rgba\(0,0,0,0\.8\)/g, 'rgba(255,255,255,0.8)'],
  [/text-fuchsia-600/g, 'text-fuchsia-400'],
  [/text-cyan-600/g, 'text-cyan-400'],
  [/text-emerald-600/g, 'text-emerald-400']
];

walkDir('./src', function(filePath) {
  if (filePath.endsWith('.tsx') || filePath.endsWith('.ts')) {
    let content = fs.readFileSync(filePath, 'utf8');
    let original = content;
    
    if (!content) return;

    for (let [pattern, replacement] of replacements) {
      content = content.replace(pattern, replacement);
    }
    
    if (content !== original) {
      fs.writeFileSync(filePath, content);
      console.log('Restored', filePath);
    }
  }
});
