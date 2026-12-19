const fs=require('node:fs'),path=require('node:path');
const assetDir='assets';
const src=Object.fromEntries(fs.readdirSync(assetDir).filter(x=>/\.(png|webp)$/.test(x)).map(f=>[f.replace(/\.[^.]+$/,''),'data:image/'+(f.endsWith('.webp')?'webp':'png')+';base64,'+fs.readFileSync(path.join(assetDir,f)).toString('base64')]));
fs.writeFileSync('assets.js','const ASSETS='+JSON.stringify(src)+';\n');
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist');
for(const f of ['index.html','style.css','audio.js','animation.js','campaign.js','ai.js','camera.js','game.js','assets.js','art.js','ui.js'])fs.copyFileSync(f,'dist/'+f);
let page=fs.readFileSync('index.html','utf8').replace(/<link rel="stylesheet" href="style.css">/,'<style>'+fs.readFileSync('style.css','utf8')+'</style>').replace(/<script src="([^"]+)"><\/script>/g,(_,f)=>'<script>'+fs.readFileSync(f,'utf8')+'</script>');
fs.writeFileSync('PLAY_CHAMPIONSHIP.html',page);fs.writeFileSync('dist/PLAY_CHAMPIONSHIP.html',page);
console.log('Built dist/ and standalone PLAY_CHAMPIONSHIP.html, '+Object.keys(src).length+' assets embedded.');
