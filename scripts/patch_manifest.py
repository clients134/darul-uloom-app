import sys,re
p=sys.argv[1];x=open(p,encoding='utf-8').read()
perms=['INTERNET','ACCESS_NETWORK_STATE','ACCESS_FINE_LOCATION','ACCESS_COARSE_LOCATION','RECORD_AUDIO','MODIFY_AUDIO_SETTINGS','POST_NOTIFICATIONS','VIBRATE','WAKE_LOCK']
add=''.join(f'    <uses-permission android:name="android.permission.{q}" />\n' for q in perms if f'android.permission.{q}"' not in x)
feat='    <uses-feature android:name="android.hardware.location.gps" android:required="false" />\n    <uses-feature android:name="android.hardware.microphone" android:required="false" />\n    <uses-feature android:name="android.hardware.sensor.compass" android:required="false" />\n'
x=x.replace('</manifest>',add+feat+'</manifest>')
x=x.replace('<application','<application android:requestLegacyExternalStorage="true"',1) if 'requestLegacyExternalStorage' not in x else x
open(p,'w',encoding='utf-8').write(x);print('manifest ok')
