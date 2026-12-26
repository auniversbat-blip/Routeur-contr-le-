// Patch Android: cleartext HTTP (routeur local), permissions réseau, signature debug fixe, version.
const fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');
const gradle=path.join(root,'android/app/build.gradle');
const manifest=path.join(root,'android/app/src/main/AndroidManifest.xml');
const b64=path.join(root,'android-signing/debug.keystore.b64');
const ks=path.join(root,'android/debug.keystore');
if(!fs.existsSync(gradle)){console.log('build.gradle absent');process.exit(0)}
let s=fs.readFileSync(gradle,'utf8');
if(fs.existsSync(b64)){fs.writeFileSync(ks,Buffer.from(fs.readFileSync(b64,'utf8').replace(/\s+/g,''),'base64'));
 if(!s.includes('signingConfigs')){const sig="    signingConfigs {\n        debug {\n            storeFile file('../debug.keystore')\n            storePassword 'android'\n            keyAlias 'androiddebugkey'\n            keyPassword 'android'\n            storeType 'PKCS12'\n        }\n    }\n";
  s=s.replace('    buildTypes {',sig+'    buildTypes {',1);
  s=s.replace('    buildTypes {\n        release {','    buildTypes {\n        debug {\n            signingConfig signingConfigs.debug\n        }\n        release {',1);}}
const run=parseInt(process.env.GITHUB_RUN_NUMBER||'0',10);
s=s.replace(/versionCode \d+/,'versionCode '+(run>0?100+run:101),1);
s=s.replace(/versionName "[^"]*"/,'versionName "1.0.0"',1);
fs.writeFileSync(gradle,s);
if(fs.existsSync(manifest)){let m=fs.readFileSync(manifest,'utf8');
 ['android.permission.INTERNET','android.permission.ACCESS_NETWORK_STATE','android.permission.ACCESS_WIFI_STATE','android.permission.CHANGE_WIFI_STATE'].forEach(p=>{
  if(!m.includes(p))m=m.replace('</manifest>','    <uses-permission android:name="'+p+'" />\n</manifest>',1);});
 if(!m.includes('usesCleartextTraffic'))m=m.replace('<application','<application android:usesCleartextTraffic="true"',1);
 fs.writeFileSync(manifest,m);}
console.log('patch OK');
