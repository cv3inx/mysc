const fs=require('fs'),path=require('path');
const parser=require('@babel/parser');const traverseMod=require('@babel/traverse');const traverse=traverseMod.default||traverseMod;const t=require('@babel/types');
const KEYS=new Set(["owner","mods","prems","botNumber","nameowner","numberowner","mail","gc","instagram","wm","wait","eror","qris","thumb","packname","author","maxwarn","groupLapor","autobio","antiporn","spam","gcspam","prefix","lann","aksesKey","APIs","APIKeys"]);
function walk(d){let o=[];for(const e of fs.readdirSync(d)){const p=path.join(d,e);let s;try{s=fs.statSync(p)}catch{continue}if(s.isDirectory())o.push(...walk(p));else if(e.endsWith('.js'))o.push(p)}return o}
const hits={};
for(const f of [...walk('plugins'),...walk('lib'),'handler.js']){
  if(f.endsWith('jadibot.js'))continue;
  let code;try{code=fs.readFileSync(f,'utf8')}catch{continue}
  let ast;try{ast=parser.parse(code,{sourceType:'module',allowReturnOutsideFunction:true,plugins:['jsx']})}catch{continue}
  traverse(ast,{Identifier(p){
    const n=p.node.name; if(!KEYS.has(n))return;
    if(!p.isReferencedIdentifier())return;
    if(t.isMemberExpression(p.parent)&&p.parent.property===p.node&&!p.parent.computed)return;
    if(p.scope.hasBinding(n))return;
    (hits[f]=hits[f]||new Set()).add(n+':'+p.node.loc.start.line);
  }});
}
const files=Object.keys(hits);
if(!files.length)console.log('CLEAN: no undefined free references to Config keys');
else for(const f of files)console.log(f+' -> '+[...hits[f]].join(', '));
