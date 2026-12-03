# cria dbg.html (cópia do index.html com o gancho window.__e para os testes). Não vai para o git.
a="reset();aptUI();setTabs();requestAnimationFrame(tick);"
t=open('index.html').read(); assert t.count(a)==1, 'âncora do mkdbg mudou'
open('dbg.html','w').write(t.replace(a,"window.__e=function(s){return eval(s)};\n"+a)); print('dbg.html ok')
