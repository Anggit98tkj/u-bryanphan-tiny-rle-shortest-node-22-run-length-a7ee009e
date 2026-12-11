F=require('fs'),d=F.readdirSync('/input')[0];
F.writeFileSync('/output/'+d.slice(0,-2)+'out',(F.readFileSync('/input/'+d)+'').replace(/.*\n/,'').replace(/(\w)\1*/g,m=>m.length+m[0]))