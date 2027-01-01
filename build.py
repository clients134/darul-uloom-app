import os,glob,sys
D=os.path.dirname(os.path.abspath(__file__));S=D+'/src/'
def r(f):
    if os.path.exists(S+f):return open(S+f,encoding='utf-8').read()
    return ''.join(open(p,encoding='utf-8').read() for p in sorted(glob.glob(S+f+'.part*'),key=lambda x:int(x.rsplit('part',1)[1])))
js=''.join(r(f) for f in ['cat.js','places.js','core.js','icons.js','i18n.js','avatar.js','live.js','ui.js','gps.js','extras.js','lang.js','lang2.js','lang3.js','content.js','books-data.js','books.js','sihah.js','offlang.js','aqaidbooks.js','musannifeen.js','aqaid.js','start.js'])
out=sys.argv[1] if len(sys.argv)>1 else D+'/www/index.html'
os.makedirs(os.path.dirname(out),exist_ok=True)
open(out,'w',encoding='utf-8').write('<!doctype html>\n<html lang="ur" data-th="sunrise"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#ffe3b0"><title>Darul Uloom Chishtia Rizvia</title>\n<link href="https://fonts.googleapis.com/css2?family=Amiri&family=Amiri+Quran&family=Scheherazade+New&family=Noto+Naskh+Arabic&family=Lateef&family=Reem+Kufi&family=Aref+Ruqaa&family=Gulzar&family=Vazirmatn&family=Markazi+Text&family=Inter:wght@400;500;600;700;800&family=Noto+Nastaliq+Urdu&family=Playfair+Display:wght@600;700&display=swap" rel="stylesheet">\n<style>'+r('ui.css')+r('sihah.css')+'</style></head><body><div id="app"><main id="view"></main><nav class="al"></nav></div>\n<script>'+js+'</script></body></html>')
print('built',out)
