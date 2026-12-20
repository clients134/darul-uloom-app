# Builds Android launcher icons from the app's own logo (AVATAR data-URI inside src/avatar.js*)
import re,glob,base64,io,os,sys
from PIL import Image,ImageDraw
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
txt=''.join(open(p,encoding='utf-8').read() for p in sorted(glob.glob(D+'/src/avatar.js*'),key=lambda x:(len(x),x)))
m=re.search(r"data:image/[a-z]+;base64,([A-Za-z0-9+/=]+)",txt)
src=Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert('RGBA')
w,h=src.size;s=min(w,h);src=src.crop(((w-s)//2,(h-s)//2,(w-s)//2+s,(h-s)//2+s))
res=sys.argv[1]  # android/app/src/main/res
sizes={'mdpi':48,'hdpi':72,'xhdpi':96,'xxhdpi':144,'xxxhdpi':192}
for d,px in sizes.items():
    os.makedirs(f'{res}/mipmap-{d}',exist_ok=True)
    sq=src.resize((px,px),Image.LANCZOS)
    sq.convert('RGB').save(f'{res}/mipmap-{d}/ic_launcher.png')
    rd=Image.new('RGBA',(px,px),(0,0,0,0));mk=Image.new('L',(px,px),0);ImageDraw.Draw(mk).ellipse((0,0,px-1,px-1),fill=255);rd.paste(sq,(0,0),mk)
    rd.save(f'{res}/mipmap-{d}/ic_launcher_round.png')
    # adaptive foreground: logo at 66% inside 108dp canvas
    f=int(px*108/48);fg=Image.new('RGBA',(f,f),(0,0,0,0));inner=int(f*0.62);fg.paste(src.resize((inner,inner),Image.LANCZOS),((f-inner)//2,(f-inner)//2))
    fg.save(f'{res}/mipmap-{d}/ic_launcher_foreground.png')
# remove default adaptive xml so legacy PNG/foreground are used consistently
for p in glob.glob(res+'/mipmap-anydpi-v26/ic_launcher*.xml'):os.remove(p)
os.makedirs(res+'/mipmap-anydpi-v26',exist_ok=True)
open(res+'/mipmap-anydpi-v26/ic_launcher.xml','w').write('<?xml version="1.0" encoding="utf-8"?><adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/ic_launcher_background"/><foreground android:drawable="@mipmap/ic_launcher_foreground"/></adaptive-icon>')
open(res+'/mipmap-anydpi-v26/ic_launcher_round.xml','w').write('<?xml version="1.0" encoding="utf-8"?><adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/ic_launcher_background"/><foreground android:drawable="@mipmap/ic_launcher_foreground"/></adaptive-icon>')
os.makedirs(res+'/values',exist_ok=True)
open(res+'/values/ic_launcher_background.xml','w').write('<?xml version="1.0" encoding="utf-8"?><resources><color name="ic_launcher_background">#FFE3B0</color></resources>')
print('icons ok')
