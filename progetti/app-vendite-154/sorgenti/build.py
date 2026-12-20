import json
srv=open('src/server.gs').read()
app=open('src/app.html').read()
qr=open('src/qr.html').read().replace('__QRLIB__', open('npm/qr.min.js').read().replace('</','<\\/'))
foto=json.load(open('foto/foto.json'))
out=srv+"\nconst PAGINA_APP_154 = "+json.dumps(app,ensure_ascii=False)+";\n\nconst PAGINA_QR_154 = "+json.dumps(qr,ensure_ascii=False)+";\n\nconst FOTO_154 = {\n"+",\n".join("  %s: %s"%(json.dumps(k),json.dumps(v)) for k,v in foto.items())+"\n};\n"
open('App vendite 154.gs','w').write(out)
print(len(out))
