
# Adds the permissions the app needs (microphone, camera, notifications, contacts) to the Android manifest.
p = 'android/app/src/main/AndroidManifest.xml'
s = open(p).read()
perms = ['RECORD_AUDIO', 'CAMERA', 'POST_NOTIFICATIONS', 'VIBRATE', 'READ_CONTACTS']
add = ''.join('    <uses-permission android:name="android.permission.%s" />\n' % x
              for x in perms if 'android.permission.%s' % x not in s)
add += '    <uses-feature android:name="android.hardware.camera" android:required="false" />\n'
add += '    <uses-feature android:name="android.hardware.microphone" android:required="false" />\n'
s = s.replace('<application', add + '    <application', 1)
if 'android.speech.RecognitionService' not in s:
    q = ('    <queries>\n        <intent><action android:name="android.speech.RecognitionService" /></intent>\n'
         '        <intent><action android:name="android.intent.action.VIEW" /><data android:scheme="upi" /></intent>\n'
         '        <intent><action android:name="android.intent.action.VIEW" /><data android:scheme="https" /></intent>\n'
         '    </queries>\n')
    s = s.replace('</manifest>', q + '</manifest>')
open(p, 'w').write(s)
print('manifest patched')
