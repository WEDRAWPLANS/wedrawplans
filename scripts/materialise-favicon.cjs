const sharp = require('sharp');
(async () => { await sharp('public/images/wedrawplans-logo.png').extract({left:253,top:160,width:400,height:400}).resize(192,192).png().toFile('public/wedrawplans-favicon.png'); })().catch(e => { console.error(e); process.exitCode=1; });
