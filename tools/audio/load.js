const vm=require("vm"),fs=require("fs"),J=__dirname+'/../../js/';
module.exports=vm.runInNewContext(['content.js','level2a.js','level2b.js','basics.js','words.js','stories.js'].map(f=>fs.readFileSync(J+f,"utf8").replace(/^if \(typeof module.*$/m,"")).join("\n")+";({DAYS,SETS,SOUNDS,VERBS,LESSON_SETS,STORIES,DEEP,ORDER,STAGES})");
