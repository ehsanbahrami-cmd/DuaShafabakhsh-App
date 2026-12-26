import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const res = path.resolve('android/app/src/main/res');
const sizes = { 'mipmap-mdpi':48, 'mipmap-hdpi':72, 'mipmap-xhdpi':96, 'mipmap-xxhdpi':144, 'mipmap-xxxhdpi':192 };
await fs.mkdir(res,{recursive:true});
for (const [folder,size] of Object.entries(sizes)) {
  const dir=path.join(res,folder); await fs.mkdir(dir,{recursive:true});
  await sharp('www/icon.svg').resize(size,size).png().toFile(path.join(dir,'ic_launcher.png'));
  await sharp('www/icon.svg').resize(size,size).png().toFile(path.join(dir,'ic_launcher_round.png'));
  await sharp('www/icon-foreground.svg').resize(size,size).png().toFile(path.join(dir,'ic_launcher_foreground.png'));
}
const any=path.join(res,'mipmap-anydpi-v26'); await fs.mkdir(any,{recursive:true});
const xml='<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@color/ic_launcher_background"/><foreground android:drawable="@mipmap/ic_launcher_foreground"/></adaptive-icon>';
await fs.writeFile(path.join(any,'ic_launcher.xml'),xml);
await fs.writeFile(path.join(any,'ic_launcher_round.xml'),xml);
const values=path.join(res,'values'); await fs.mkdir(values,{recursive:true});
await fs.writeFile(path.join(values,'launcher_colors.xml'),'<resources><color name="ic_launcher_background">#073B35</color></resources>');
console.log('Generated Dua Darmani Android launcher icons.');
