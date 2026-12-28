/* ---------- Equipment: what each kind of gear unlocks ---------- */
const MUS={chest:"Chest",shoulders:"Shoulders",back:"Back",biceps:"Biceps",triceps:"Triceps",legs:"Legs",core:"Core"};
const KIT={
 db:["Dumbbells",/dumb|select.?tech/i],barbell:["Barbell or EZ bar",/barbell|olympic|ez.?(curl.?)?bar|trap bar|(squat|power) rack/i],
 kb:["Kettlebell",/kettle/i],bar:["Pull-up bar",/pull.?up|chin.?up|door.*bar/i],bench:["Bench",/\bbench/i],
 band:["Resistance bands",/\bbands?\b|\btubes?\b|resistance/i],cable:["Cable or lat machine",/cable|pulley|lat (pull|mach)|functional trainer|home gym|crossover|bowflex/i],
 dip:["Dip bars",/\bdips?\b|parallel|parallette/i],rings:["Rings or suspension straps",/\brings?\b|trx|suspension|straps/i],
 wheel:["Ab wheel",/\bab\b.*(wheel|roller)|ab.?wheel|rollout/i],ball:["Exercise ball",/(stability|exercise|swiss|yoga|balance|gym) ball/i],
 vest:["Weight vest or backpack",/vest|back.?pack|ruck/i],heavy:["Sandbag, plate or medicine ball",/sand.?bag|medicine|med ball|slam|\bplates?\b|heavy bag/i],
 rope:["Jump rope",/jump.?rope|skipping/i],cardio:["Cardio machine",/tread|bike|cycl|rower|rowing|elliptical|stair|peloton|step.?mill/i],
 other:["Something else",/$^/]};
const detect=t=>Object.keys(KIT).find(k=>KIT[k][1].test(t))||"other";
{const M={chest:"inc dec bench floorp fly push",shoulders:"ohp lat rear",back:"pull pullover row",biceps:"curl ham",triceps:"tri skull",legs:"bss rdl gsq rlunge calf",core:"legr plank"};for(const m in M)M[m].split(" ").forEach(i=>EX[i].m=m);
 for(const i in EX)if(!EX[i].bw)EX[i].need=["db"];EX.bench.need=EX.inc.need=["db","bench"];EX.pull.need=["bar"]}
{const bw=(name,fig,m,area,lo,hi,pr,cue,x={})=>({name,fig,m,area,bw:1,lo,hi,rest:60,cue,pr:[0,pr],...x}),wt=(name,fig,m,area,need,start,pr,cue,x={})=>({name,fig,m,area,need,eq:1,lo:8,hi:12,start,step:5,rest:90,cue,pr:[8,pr],...x}),BB={hold:"Total bar weight"},R5=[10,15,20,30,40],R3=[12,20,30,40,50];
Object.assign(EX,{
 wide:bw("Wide push-up","push","chest","Chest",8,25,R5,"Hands wider than your shoulders. Chest to the floor, elbows out at about 45°."),
 dia:bw("Diamond push-up","push","triceps","Triceps",6,20,[5,10,20,30,40],"Hands together under your chest, elbows close to your ribs. Drop to your knees if you need to."),
 pike:bw("Pike push-up","pike","shoulders","Shoulders",6,15,[5,10,15,20,30],"Hips high, body in an upside-down V. Lower the top of your head toward the floor."),
 updown:bw("Up-down plank","plank","shoulders","Shoulders and core",10,20,R5,"From your forearms, push up to your hands one arm at a time, then back down. Keep your hips still."),
 bwsq:bw("Bodyweight squat","bwsq","legs","Quads",15,40,[20,30,40,60,80],"Sit down between your knees, chest up. Take 3 seconds to lower."),
 bwbss:bw("Bulgarian split squat, no weight","bwbss","legs","Quads and glutes",10,25,R5,"Back foot on a couch or chair. Drop your back knee toward the floor.",{side:"leg"}),
 bwlunge:bw("Reverse lunge, no weight","bwlunge","legs","Quads and glutes",10,25,R5,"Step back and lower until both knees hit 90°. Finish one leg, then switch.",{side:"leg"}),
 bridge:bw("Glute bridge","bridge","legs","Glutes and hamstrings",15,30,[20,30,40,60,80],"Feet close to your hips. Drive through your heels and squeeze for 1 second at the top."),
 bwcalf:bw("Calf raise, no weight","bwcalf","legs","Calves",20,40,[20,30,40,60,80],"All the way up, hold 1 second, all the way down.",{rest:45}),
 superm:bw("Superman","superm","back","Back and rear delts",10,25,R5,"Face down, arms out front. Lift your arms and legs together, hold 2 seconds."),
 towel:bw("Towel curl","towel","biceps","Biceps",8,15,[8,12,16,20,25],"Loop a towel under your foot and pull up against your own leg. Go slow and hard.",{side:"arm"}),
 bbbench:wt("Barbell bench press","bench","chest","Chest",["barbell","bench"],95,[95,135,155,185,225],"Lower to mid-chest, press up. Leave a rep in the tank when you train alone, and use safety bars if you have them.",BB),
 bbrow:wt("Barbell row","bentrow","back","Back",["barbell"],75,[75,95,115,135,165],"Hinge over with a flat back. Pull the bar to your belly button.",BB),
 bbsq:wt("Barbell squat","bbsq","legs","Quads and glutes",["barbell"],95,[95,135,165,205,255],"Bar across your upper back. Sit down until your thighs are level, then stand. Use a rack with safeties.",BB),
 bbrdl:wt("Barbell Romanian deadlift","rdl","legs","Hamstrings and glutes",["barbell"],95,[95,135,165,205,255],"Push your hips back, slide the bar down your thighs to mid-shin. Flat back.",BB),
 bbohp:wt("Barbell overhead press","ohp","shoulders","Shoulders",["barbell"],55,[55,75,95,115,135],"Squeeze your glutes, press from your collarbone to overhead.",BB),
 bbcurl:wt("Barbell curl","curl","biceps","Biceps",["barbell"],40,[40,50,60,75,95],"Elbows pinned to your sides. Take 3 seconds to lower.",{...BB,rest:60}),
 kbswing:wt("Kettlebell swing","swing","legs","Glutes and hamstrings",["kb"],35,[25,35,45,53,70],"Snap your hips forward and let the bell float to chest height. It's a hinge, not a squat.",{hold:"One kettlebell",lo:12,hi:20,rest:60,pr:[12,[25,35,45,55,70]]}),
 kbgob:wt("Kettlebell goblet squat","gsq","legs","Quads",["kb"],35,[25,35,45,55,70],"Hold the bell at your chest. Sit between your knees, stand.",{hold:"One kettlebell"}),
 kbpress:wt("Kettlebell press","ohp","shoulders","Shoulders",["kb"],25,[15,25,35,45,55],"Bell resting on your forearm. Press straight up, no leaning.",{hold:"One kettlebell",side:"arm"}),
 kbrow:wt("Kettlebell row","row","back","Back",["kb"],35,[25,35,45,55,70],"Hand on a chair, flat back. Pull to your hip.",{hold:"One kettlebell",side:"arm"}),
 pulldn:wt("Lat pulldown","pulldn","back","Back width",["cable"],80,[70,100,120,150,180],"Pull the bar to your collarbone, elbows down to your ribs.",{hold:"Weight on the stack"}),
 pushdn:wt("Cable pushdown","pushdn","triceps","Triceps",["cable"],30,[25,35,45,60,80],"Elbows pinned to your sides. Push down until your arms lock.",{hold:"Weight on the stack",lo:10,hi:15,rest:60,pr:[10,[25,35,45,60,80]]}),
 facep:wt("Face pull","facep","shoulders","Rear delts",["cable"],25,[20,30,40,50,65],"Pull the rope to your forehead, elbows high.",{hold:"Weight on the stack",lo:12,hi:20,rest:60,pr:[12,[20,30,40,50,65]]}),
 cfly:wt("Cable fly","bfly","chest","Chest",["cable"],15,[10,15,20,30,40],"Slight bend in your elbows. Hug a barrel and squeeze for 1 second.",{hold:"Weight per side",lo:10,hi:15,rest:60,pr:[10,[10,15,20,30,40]]}),
 bpa:bw("Band pull-apart","bpa","shoulders","Rear delts",15,30,[15,25,35,45,60],"Arms straight out front. Pull the band apart until it touches your chest.",{need:["band"],rest:45}),
 brow:bw("Band row","browf","back","Back",12,25,R3,"Stand on the band, hinge over, pull to your belly button.",{need:["band"]}),
 bpd:bw("Band pulldown","pulldn","back","Back width",12,25,R3,"Hang the band over a closed door or bar. Pull your elbows down to your ribs.",{need:["band"]}),
 bcurl:bw("Band curl","towel","biceps","Biceps",12,25,R3,"Stand on the band, elbows pinned. Slow on the way down.",{need:["band"]}),
 bpush:bw("Band pushdown","pushdn","triceps","Triceps",12,25,R3,"Hang the band over a closed door. Push down until your arms lock.",{need:["band"]}),
 blat:bw("Band lateral raise","blat","shoulders","Side delts",12,25,R3,"Stand on the band. Raise out to the sides to shoulder height.",{need:["band"]}),
 dips:bw("Dips","dips","triceps","Chest and triceps",6,15,[5,10,15,20,30],"Lower until your upper arms are level with the floor, press back up. Stop if your shoulders pinch.",{need:["dip"],rest:90}),
 ringrow:bw("Suspended row","invrow","back","Back",8,15,[8,12,16,20,30],"Lean back, body straight, pull your chest to your hands. Walk your feet forward to make it harder.",{need:["rings"],rest:75}),
 rollout:bw("Ab wheel rollout","rollout","core","Abs",6,15,[5,10,15,20,30],"From your knees, roll out as far as you can with a flat back, then pull back in.",{need:["wheel"]}),
 ballcurl:bw("Ball leg curl","bridge","legs","Hamstrings",8,20,[8,12,20,30,40],"Heels on the ball, hips up. Pull the ball toward you.",{need:["ball"]}),
 wpush:wt("Weighted push-up","push","chest","Chest",["vest"],10,[10,20,30,40,50],"Vest or loaded backpack on. Chest to the floor every rep.",{hold:"Added weight",lo:8,hi:20}),
 carry:bw("Loaded carry","carryf","core","Grip and core",30,60,[30,45,60,90,120],"Hold the weight tight and walk tall. Enter the seconds you walked.",{need:["heavy"],sec:1}),
 rope:bw("Jump rope","jump","legs","Conditioning",60,120,[60,120,180,240,300],"Small jumps, wrists do the work. Enter the seconds you lasted.",{need:["rope"],sec:1}),
 cardio:bw("Cardio intervals","jump","legs","Conditioning",60,120,[60,120,180,240,300],"Go hard for each round, then rest. Enter the seconds.",{need:["cardio"],sec:1})
})}
HEAVY.push("bbbench","bbrow","bbsq","bbrdl","bbohp");
/* Best option first; the first one the person has the gear for is used */
const ALT={bench:["bbbench","bench","floorp","wide"],inc:["inc","dec"],floorp:["floorp","wide"],ohp:["ohp","bbohp","kbpress","pike"],fly:["cfly","fly","wide"],lat:["lat","blat","updown"],rear:["facep","rear","bpa","superm"],row:["bbrow","row","kbrow","brow","ringrow","superm"],pull:["pull","pulldn","pullover","bpd","ringrow","superm"],pullover:["pullover","bpd","superm"],curl:["bbcurl","curl","bcurl","towel"],ham:["ham","bcurl","towel"],tri:["pushdn","tri","bpush","dia"],skull:["dips","skull","bpush","dia"],bss:["bss","bwbss"],rdl:["bbrdl","rdl","kbswing","bridge"],gsq:["bbsq","gsq","kbgob","bwsq"],rlunge:["rlunge","bwlunge"],calf:["calf","bwcalf"],plank:["rollout","plank"],push:["wpush","push"]};
/* Gear that gets its own extra exercise: [exercise, sets, plan day] */
const EXTRA={kb:["kbswing",3,3],band:["bpa",3,1],rings:["ringrow",3,2],ball:["ballcurl",3,3],heavy:["carry",3,6],rope:["rope",3,6],cardio:["cardio",4,6]},MDAY={chest:1,shoulders:6,back:2,biceps:2,triceps:5,legs:3,core:3},MFIG={chest:"push",shoulders:"press",back:"invrow",biceps:"towel",triceps:"pushdn",legs:"bwsq",core:"legr"};
/* Extra ready-made workouts for a custom week */
const XT={push:["Push day",[["bench",4],["inc",3],["ohp",3],["lat",4],["tri",3],["push",2]]],pull:["Pull day",[["pull",4],["row",4],["rear",3],["curl",4],["ham",3]]],legs:["Leg day",[["gsq",4],["rdl",4],["rlunge",3],["calf",4],["legr",3]]],upper:["Upper body",[["bench",3],["row",3],["ohp",3],["pull",3],["curl",3],["tri",3]]],full:["Full body",[["gsq",3],["bench",3],["row",3],["ohp",3],["curl",2],["plank",2]]],arms:["Arms and shoulders",[["curl",4],["tri",4],["lat",4],["ham",3],["skull",3]]],core:["Core and burn",[["plank",3],["legr",3],["updown",3]],1]};
