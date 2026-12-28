/* ---------- Exercises. start/step in lb. lo-hi = rep range. ---------- */
const EX = {
  inc:{name:"Incline dumbbell press",fig:"inc",area:"Upper chest",lo:8,hi:12,start:30,step:5,each:1,rest:90,cue:"Set the bench to about 30°. Lower to your upper chest, press up and slightly in."},
  dec:{name:"Feet-elevated push-up",fig:"dec",area:"Upper chest",bw:1,lo:8,hi:20,rest:90,cue:"Feet on a couch or chair, hands on the floor. Chest to the floor, body straight. Hitting 20? Wear a loaded backpack."},
  bench:{name:"Dumbbell bench press",fig:"bench",area:"Chest",lo:8,hi:12,start:35,step:5,each:1,rest:90,cue:"Flat bench. Lower to the sides of your chest, press straight up."},
  floorp:{name:"Dumbbell floor press",fig:"floorp",area:"Chest",lo:8,hi:12,start:35,step:5,each:1,rest:90,cue:"Lie on the floor, knees bent. Lower until your upper arms touch down, pause, press."},
  fly:{name:"Dumbbell fly",fig:"fly",area:"Chest",lo:10,hi:15,start:15,step:2.5,each:1,rest:60,cue:"Lie on the floor, elbows slightly bent. Open wide until your upper arms touch down, then hug a barrel and squeeze your chest for 1 second."},
  push:{name:"Push-ups",fig:"push",area:"Chest",bw:1,lo:10,hi:30,rest:60,cue:"Chest to the floor every rep. Can't finish? Drop to your knees and keep going."},
  ohp:{name:"Overhead press",fig:"ohp",area:"Shoulders",lo:8,hi:12,start:25,step:5,each:1,rest:90,cue:"Stand tall, squeeze your glutes. Press from shoulders to overhead without leaning back."},
  lat:{name:"Lateral raise",fig:"lat",area:"Side delts",lo:12,hi:20,start:10,step:2.5,each:1,rest:60,cue:"Raise out to the sides to shoulder height, lower slowly. This is what makes your waist look smaller."},
  rear:{name:"Rear delt fly",fig:"rear",area:"Rear delts",lo:12,hi:20,start:10,step:2.5,each:1,rest:60,cue:"Hinge over with a flat back. Raise the dumbbells out wide, squeeze your shoulder blades."},
  pull:{name:"Pull-ups",fig:"pull",area:"Back width",bw:1,lo:4,hi:12,rest:90,cue:"Full hang to chin over the bar. Can't get 4? Jump up and lower for 5 seconds."},
  pullover:{name:"Dumbbell pullover",fig:"pullover",area:"Back width",lo:10,hi:15,start:30,step:5,rest:90,cue:"Lie down, one dumbbell in both hands over your chest. Reach back overhead, then pull it back over."},
  row:{name:"One-arm row",fig:"row",area:"Back",lo:8,hi:12,start:40,step:5,side:"arm",rest:60,cue:"Hand and knee on a bench, couch or chair. Pull to your hip, not your chest."},
  curl:{name:"Dumbbell curl",fig:"curl",area:"Biceps",lo:8,hi:12,start:20,step:2.5,each:1,rest:60,cue:"Elbows pinned to your sides, palms up. Take 3 seconds to lower."},
  ham:{name:"Hammer curl",fig:"curl",area:"Biceps and forearm",lo:10,hi:15,start:20,step:2.5,each:1,rest:60,cue:"Same as a curl with thumbs pointing up the whole time. Adds arm thickness."},
  tri:{name:"Overhead triceps extension",fig:"tri",area:"Triceps",lo:10,hi:15,start:30,step:5,rest:60,cue:"One dumbbell in both hands overhead. Lower behind your head, press up."},
  skull:{name:"Lying triceps extension",fig:"skull",area:"Triceps",lo:10,hi:15,start:15,step:2.5,each:1,rest:60,cue:"On your back, arms straight up. Bend only at the elbows, dumbbells beside your ears."},
  bss:{name:"Bulgarian split squat",fig:"bss",area:"Quads and glutes",lo:8,hi:12,start:20,step:5,each:1,side:"leg",rest:75,cue:"Back foot on a couch or chair. Drop your back knee toward the floor."},
  rdl:{name:"Romanian deadlift",fig:"rdl",area:"Hamstrings and glutes",lo:8,hi:12,start:40,step:5,each:1,rest:90,cue:"Push your hips back, slide the dumbbells down to mid-shin. Keep your back flat."},
  gsq:{name:"Goblet squat",fig:"gsq",area:"Quads",lo:10,hi:15,start:40,step:5,rest:90,cue:"One dumbbell at your chest. Sit between your knees, chest up, stand."},
  rlunge:{name:"Reverse lunge",fig:"rlunge",area:"Quads and glutes",lo:8,hi:12,start:20,step:5,each:1,side:"leg",rest:75,cue:"Step back and lower until both knees hit 90°. Finish one leg, then switch."},
  calf:{name:"Standing calf raise",fig:"calf",area:"Calves",lo:12,hi:20,start:40,step:5,each:1,rest:45,cue:"All the way up, hold 1 second, all the way down."},
  legr:{name:"Lying leg raise",fig:"legr",area:"Lower abs",bw:1,lo:10,hi:20,rest:45,cue:"Press your lower back into the floor. Lower slowly without touching down."},
  plank:{name:"Plank",fig:"plank",area:"Core",bw:1,sec:1,lo:45,hi:90,rest:45,cue:"Forearms down, squeeze glutes and abs hard. Enter the seconds you held."}
};
/* [exercise, sets, superset with the next one] ; weekday 0 = Sunday */
const GOALS={
  cut:{name:"Cut",tag:"Lose fat, keep your muscle",train:"Slightly fewer sets, plus a 10-minute burn three days a week",pace:"Aim to lose 0.5 to 1.25 lb a week",cal:.8,pro:1.1,fat:.8,steps:"12,000",rate:[-1.5,-.3]},
  recomp:{name:"Recomp",tag:"Same weight, leaner and more muscular",train:"Balanced sets, with extra chest and biceps",pace:"Aim to hold your weight while your waist shrinks",cal:.89,pro:1,fat:.92,steps:"10,000",rate:[-1,.5]},
  bulk:{name:"Bulk",tag:"Gain size and strength",train:"More sets, heavier weights, longer rests",pace:"Aim to gain 0.25 to 0.75 lb a week",cal:1.1,pro:1,fat:1.1,steps:"8,000",rate:[.1,1]}
};
const ROUT={
 recomp:{
  1:{name:"Chest and shoulders",list:[["inc",4],["bench",3],["ohp",3],["fly",3,1],["lat",4],["push",2]]},
  2:{name:"Back and biceps",list:[["pull",4],["row",4],["rear",3,1],["curl",4],["ham",3],["legr",3]]},
  3:{name:"Legs and abs",list:[["bss",3],["rdl",4],["gsq",3],["calf",4,1],["legr",3],["plank",3]]},
  5:{name:"Chest and arms",list:[["bench",4],["inc",3],["row",4],["fly",3],["curl",4,1],["tri",3],["push",2]]},
  6:{name:"Shoulders, arms and burn",fin:1,list:[["ohp",3],["rlunge",3],["lat",5],["ham",4,1],["skull",3],["plank",2]]}},
 cut:{
  1:{name:"Chest and shoulders",fin:1,list:[["inc",3],["bench",3],["ohp",3],["fly",2,1],["lat",3],["push",2]]},
  2:{name:"Back and biceps",list:[["pull",4],["row",3],["rear",3,1],["curl",3],["ham",2],["legr",3]]},
  3:{name:"Legs, abs and burn",fin:1,list:[["bss",3],["rdl",3],["gsq",2],["calf",3,1],["legr",3],["plank",3]]},
  5:{name:"Chest and arms",list:[["bench",3],["inc",3],["row",3],["lat",3],["curl",3,1],["tri",3],["push",2]]},
  6:{name:"Shoulders, arms and burn",fin:1,list:[["ohp",3],["rlunge",2],["lat",4],["ham",3,1],["skull",3],["plank",2]]}},
 bulk:{
  1:{name:"Chest and shoulders",list:[["inc",4],["bench",4],["ohp",4],["fly",3,1],["lat",4],["push",3]]},
  2:{name:"Back and biceps",list:[["pull",5],["row",5],["rear",3,1],["curl",4],["ham",4],["legr",3]]},
  3:{name:"Legs and abs",list:[["bss",4],["rdl",4],["gsq",4],["calf",4,1],["legr",3]]},
  5:{name:"Chest and arms",list:[["bench",4],["inc",4],["row",4],["fly",3],["curl",4,1],["tri",4]]},
  6:{name:"Shoulders and arms",list:[["ohp",4],["rlunge",3],["lat",5],["ham",4,1],["skull",4],["plank",2]]}}
};
/* Bulk days take the big lifts heavier */
const HEAVY=["bench","floorp","inc","ohp","row","rdl","bss","rlunge","gsq","pullover"];
const PHASES=[
  [2,"Dial in","Stop each set with 2 good reps left. Find your weights and lock in form."],
  [6,"Push","Stop 1 rep short on most sets. Take the last set of every exercise to failure."],
  [7,"Recover","Half the sets this week, same weights. This is where the growth catches up. Don't skip it."],
  [12,"Brutal","Last set to failure, then drop the weight by a third and go to failure again on chest, shoulders and arms."]
];
/* ---------- Foods, per 100 g: kcal, protein, carbs, fat, then portions ---------- */
const FOODS = Object.fromEntries(`
ghost|Ghost Whey, Cocoa Puffs|371.4|71.43|8.57|4.29|scoop=35
chicken|Chicken breast, cooked|165|31|0|3.6|breast=170;cup=140
chickenraw|Chicken breast, raw|120|22.5|0|2.6|breast=225
rotis|Rotisserie chicken breast, no skin|148|28|0|3.6|cup=140
thigh|Chicken thigh, cooked|209|26|0|10.9|thigh=115
beef85|Ground beef 85/15, cooked|256|27.7|0|15.3|patty=85
beef93|Ground beef 93/7, cooked|209|28.9|0|9.5|patty=85
beef90|Ground beef 90/10, cooked|230|28.5|0|12|patty=85
beef80|Ground beef 80/20, cooked|272|27|0|17.4|patty=85
rice|White rice, cooked|130|2.7|28.2|0.3|cup=158
brown|Brown rice, cooked|123|2.7|25.6|1|cup=202
ricedry|White rice, dry|365|7.1|80|0.7|cup=185
potato|Potatoes, boiled or baked|87|1.9|20.1|0.1|medium=170;cup=156
sweet|Sweet potato, baked|90|2|20.7|0.2|medium=150;cup=200
corn|Corn, canned, drained|67|2.3|14.3|1.2|cup=164;can=240
beans|Black beans, canned, drained|91|6|16.6|0.3|cup=172;can=255
chile|Diced green chilies, canned|21|0.7|4.6|0.3|can=113;tbsp=15
greenb|Green beans, canned, drained|21|1|4.4|0.4|cup=135
carrot|Carrots|41|0.9|9.6|0.2|medium=61;cup=128
broc|Broccoli, cooked|35|2.4|7.2|0.4|cup=156
spin|Spinach, raw|23|2.9|3.6|0.4|cup=30
oil|Olive oil|884|0|0|100|tbsp=14;tsp=4.5
butter|Butter|717|0.9|0.1|81|tbsp=14
coffee|Black coffee|1|0.1|0|0|cup=240
egg|Egg, whole|143|12.6|0.7|9.5|large=50
eggw|Egg whites|52|10.9|0.7|0.2|large=33;cup=243
bacon|Bacon, cooked|541|37|1.4|42|slice=8
turkey|Ground turkey 93/7, cooked|213|27|0|11.6|patty=85
steak|Sirloin steak, cooked|212|29|0|9.8|6 oz=170
pork|Pork chop, cooked|209|27|0|10.5|chop=145
salmon|Salmon, cooked|206|22|0|12.4|fillet=170
tuna|Tuna, canned in water|116|25.5|0|0.8|can=113
shrimp|Shrimp, cooked|99|24|0.2|0.3|3 oz=85
tilapia|Tilapia, cooked|128|26|0|2.7|fillet=87
milk|Milk, 2%|50|3.3|4.8|2|cup=244
milkw|Milk, whole|61|3.2|4.8|3.3|cup=244
fair|Fairlife milk, 2%|50|5.4|2.5|1.9|cup=240
yog|Greek yogurt, nonfat|59|10.2|3.6|0.4|cup=227
cott|Cottage cheese, low fat|82|11|4.3|2.3|cup=226
ched|Cheddar cheese|403|23|3.1|33|slice=21;oz=28
mozz|Mozzarella, part skim|254|24|2.8|16|oz=28
oats|Oats, dry|379|13.2|67.7|6.5|half cup=40
pasta|Pasta, cooked|158|5.8|30.9|0.9|cup=140
bread|White bread|266|8.9|49|3.3|slice=28
wheat|Whole wheat bread|252|12.4|42.7|3.5|slice=32
bagel|Bagel, plain|264|10.6|52|1.3|bagel=105
tort|Flour tortilla|306|8.2|50|7.9|8 inch=49;10 inch=72
ctort|Corn tortilla|218|5.7|44.6|2.9|tortilla=26
bun|Burger bun|279|9.8|50|3.9|bun=50
cereal|Cocoa Puffs cereal|383|5|85|4.5|cup=36
banana|Banana|89|1.1|22.8|0.3|medium=118
apple|Apple|52|0.3|13.8|0.2|medium=182
orange|Orange|47|0.9|11.8|0.1|medium=131
straw|Strawberries|32|0.7|7.7|0.3|cup=152
blue|Blueberries|57|0.7|14.5|0.3|cup=148
grape|Grapes|69|0.7|18|0.2|cup=151
avo|Avocado|160|2|8.5|14.7|half=75
pb|Peanut butter|588|25|20|50|tbsp=16
almond|Almonds|579|21|21.6|50|oz=28
honey|Honey|304|0.3|82|0|tbsp=21
sugar|Sugar|387|0|100|0|tsp=4
jam|Jelly or jam|278|0.4|69|0.1|tbsp=20
salsa|Salsa|29|1.5|6.6|0.2|tbsp=16
ket|Ketchup|101|1|27|0.1|tbsp=17
mayo|Mayonnaise|680|1|0.6|75|tbsp=14
ranch|Ranch dressing|430|1.3|5.9|44.5|tbsp=15
bbq|BBQ sauce|172|0.8|41|0.6|tbsp=17
hot|Hot sauce|11|0.5|1.8|0.4|tsp=5
soy|Soy sauce|53|8|4.9|0.6|tbsp=16
pinto|Pinto beans, canned, drained|114|7|20|0.9|cup=170
peas|Green peas, cooked|84|5.4|15.6|0.2|cup=160
pepper|Bell pepper|31|1|6|0.3|medium=119
onion|Onion|40|1.1|9.3|0.1|medium=110
tomato|Tomato|18|0.9|3.9|0.2|medium=123
cuc|Cucumber|15|0.7|3.6|0.1|cup=104
lett|Lettuce|17|1.2|3.3|0.3|cup=47
jerky|Beef jerky|410|33|11|25.6|oz=28
deli|Deli turkey|104|17|4|1.8|slice=28
fries|French fries|312|3.4|41|15|small=71;medium=117;large=154
nug|Chicken nuggets|296|15|15|19|piece=16
burger|Cheeseburger, fast food|263|13|27|11.8|burger=119
pizza|Cheese pizza|266|11.4|33|10|slice=107
chips|Potato chips|536|7|53|35|oz=28
cookie|Chocolate chip cookie|488|5|64|24|cookie=16
ice|Vanilla ice cream|207|3.5|23.6|11|half cup=66
choc|Milk chocolate|535|7.7|59|30|bar=43
soda|Cola|42|0|10.6|0|can=355
oj|Orange juice|45|0.7|10.4|0.2|cup=248
beer|Beer|43|0.5|3.6|0|can=355
cream|Heavy cream|340|2.8|2.7|36|tbsp=15`.trim().split("\n").map(l=>{const [id,n,k,p,c,f,u]=l.split("|");return [id,{id,n,k:+k,p:+p,c:+c,f:+f,u:(u||"").split(";").filter(Boolean).map(x=>{const [a,b]=x.split("=");return [a,+b]})}]}));

/* ---------- Meal plans. [food, grams, group]: groups 1 carbs, 2 protein, 3 fat are resized to hit your macros ---------- */
const MT=["5:45 am, before work","12:00 pm, lunch","3:00 pm, fuel for training","6:30 pm, after training"];
const SH=["Iced mocha shake",[["ghost",35],["coffee",240]]],SH2=["Double mocha shake",[["ghost",70],["coffee",300]]];
const PLANS={
 recomp:{
  rice:["Rice day",SH,["Beef burrito bowl",[["beef85",150,2],["rice",280,1],["beans",120],["corn",60],["chile",30]]],["Chicken and rice",[["chicken",130,2],["rice",230,1],["oil",14,3]]],["Crispy potatoes and chicken",[["chicken",120,2],["potato",350,1],["oil",18,3]]]],
  potato:["Potato day",SH,["Loaded sweet potato",[["beef85",150,2],["sweet",400,1],["beans",100],["chile",30]]],["Green chile chicken bowl",[["chicken",130,2],["rice",230,1],["corn",60],["chile",30],["oil",14,3]]],["Crispy potatoes and chicken",[["chicken",120,2],["potato",350,1],["oil",18,3]]]],
  easy:["Easy to finish",SH2,["Beef burrito bowl",[["beef85",150,2],["rice",280,1],["beans",100],["chile",30]]],["Chocolate rice pudding",[["ghost",35],["rice",240,1],["oil",9,3]]],["Chicken over mashed potatoes",[["chicken",100,2],["potato",330,1],["oil",27,3]]]]},
 cut:{
  rice:["Rice day",SH,["Lean burrito bowl",[["beef93",150,2],["rice",190,1],["beans",120],["corn",60],["chile",60]]],["Chicken, rice and green beans",[["chicken",140,2],["rice",160,1],["greenb",135],["oil",10,3]]],["Crispy potatoes and chicken",[["chicken",140,2],["potato",280,1],["greenb",135],["oil",14,3]]]],
  potato:["Potato day",SH,["Loaded sweet potato",[["beef93",150,2],["sweet",270,1],["beans",120],["chile",60]]],["Green chile chicken and potatoes",[["chicken",140,2],["potato",260,1],["corn",60],["chile",60],["oil",10,3]]],["Crispy potatoes and chicken",[["chicken",140,2],["potato",280,1],["greenb",135],["oil",14,3]]]],
  easy:["Quick day",SH2,["Lean burrito bowl",[["beef93",150,2],["rice",190,1],["beans",120],["chile",30]]],["Chocolate rice pudding",[["ghost",35],["rice",180,1]]],["Chicken and potatoes",[["chicken",140,2],["potato",300,1],["greenb",135],["oil",16,3]]]]},
 bulk:{
  rice:["Rice day",SH,["Beef burrito bowl",[["beef85",150,2],["rice",400,1],["beans",130],["corn",80],["chile",30]]],["Chicken and rice",[["chicken",100,2],["rice",380,1],["oil",18,3]]],["Crispy potatoes and chicken",[["chicken",100,2],["potato",550,1],["oil",25,3]]]],
  potato:["Potato day",SH,["Loaded sweet potato",[["beef85",150,2],["sweet",520,1],["beans",130],["chile",30]]],["Green chile chicken bowl",[["chicken",100,2],["rice",380,1],["corn",80],["chile",30],["oil",18,3]]],["Crispy potatoes and chicken",[["chicken",100,2],["potato",550,1],["oil",25,3]]]],
  easy:["Easy to finish",["Mass shake",[["ghost",35],["milkw",366],["oats",60],["banana",118],["pb",32]]],["Beef burrito bowl",[["beef85",130,2],["rice",330,1],["beans",100],["chile",30]]],["Chocolate rice pudding",[["ghost",35],["rice",330,1],["honey",21]]],["Chicken over mashed potatoes",[["chicken",90,2],["potato",400,1],["oil",18,3]]]]}
};
const RECIPES=[
  ["rb","Beef burrito bowl","15 min",[["beef85",150],["rice",250],["beans",120],["corn",60],["chile",30]],["Brown the beef with salt, chili powder, cumin and garlic powder.","Stir in the beans, corn and green chilies for 2 minutes.","Spoon over hot rice."]],
  ["rb","Green chile chicken bowl","10 min",[["chicken",150],["rice",230],["corn",60],["chile",60],["oil",14]],["Warm the oil and green chilies in a pan.","Add diced cooked chicken, corn, salt and garlic powder. Cook 3 minutes.","Serve over rice."]],
  ["rcb","Crispy potatoes and chicken","30 min",[["chicken",130],["potato",350],["oil",14]],["Dice the potatoes small. Toss with oil, salt, paprika and garlic powder.","Air fry at 400°F for 20 minutes, shaking once.","Add diced cooked chicken for the last 3 minutes."]],
  ["rb","Loaded sweet potato","10 min",[["beef85",130],["sweet",350],["beans",100],["chile",30]],["Poke the sweet potatoes and microwave 6 to 9 minutes until soft.","Brown the beef with chili powder and salt, then stir in beans and chilies.","Split the potatoes open and pile it on."]],
  ["rb","Black bean beef chili","35 min",[["beef85",150],["beans",170],["corn",80],["chile",60],["rice",150]],["Brown the beef with chili powder, cumin, salt and garlic powder.","Add beans, corn, chilies and a cup of water. Simmer 20 minutes.","Serve over rice. Make four batches at once and freeze them."]],
  ["rb","Beef and potato hash","25 min",[["beef85",150],["potato",350],["corn",60],["chile",30]],["Fry diced boiled potatoes in a hot pan until brown. Set aside.","Brown the beef in the same pan.","Add everything back with corn, chilies, salt and pepper."]],
  ["rb","Smash patties and wedges","30 min",[["beef90",170],["potato",350],["oil",10]],["Cut potatoes into wedges, toss with oil and salt, air fry at 400°F for 22 minutes.","Roll the beef into 3 balls and smash them flat in a very hot pan.","2 minutes, flip, 1 minute. Salt well."]],
  ["rb","Chicken fried rice","12 min",[["chicken",140],["rice",280],["corn",80],["oil",14],["soy",16]],["Use cold rice from the fridge. It crisps better.","Fry rice in the oil on high for 4 minutes without stirring much.","Add chicken, corn and soy sauce for 2 minutes."]],
  ["rb","Chicken over mashed potatoes","20 min",[["chicken",130],["potato",350],["oil",18]],["Boil the potatoes and mash with the oil, salt and a splash of their water.","Slice the chicken over the top.","Softer food goes down easier when you're full."]],
  ["rcb","Iced mocha shake","2 min",[["ghost",35],["coffee",240]],["Let the coffee cool first. Hot coffee makes whey clump.","Shake coffee, ice and 1 scoop."]],
  ["rcb","Chocolate rice pudding","3 min",[["ghost",35],["rice",220]],["Microwave cooked rice with a splash of water.","Let it cool for a minute, then stir in 1 scoop and a pinch of salt.","Best thing to eat after lifting when you can't face chicken."]],
  ["c","Lean burrito bowl","15 min",[["beef93",150],["rice",150],["beans",120],["corn",60],["chile",60]],["Brown the beef with chili powder, cumin, salt and garlic powder. Drain it.","Stir in beans, corn and the whole half-can of chilies.","Spoon over a smaller scoop of rice. The beans keep you full."]],
  ["c","Green chile chicken soup","25 min",[["chicken",170],["potato",200],["corn",60],["beans",80],["chile",80]],["Simmer diced potatoes in 2 cups of salted water for 12 minutes.","Add shredded cooked chicken, corn, beans, chilies, cumin and garlic powder.","Cook 5 more minutes. Huge bowl, low calories."]],
  ["c","Chicken and green bean skillet","12 min",[["chicken",170],["greenb",270],["potato",200],["oil",7]],["Brown diced boiled potatoes in the oil.","Add drained green beans and cook until they blister.","Toss in sliced chicken, salt, pepper and garlic powder."]],
  ["b","Mass shake","3 min",[["ghost",35],["milkw",366],["oats",60],["banana",118],["pb",32]],["Blend the oats dry first until powdery.","Add milk, banana, peanut butter, 1 scoop and ice.","Blend again. Drink it over 20 minutes."]],
  ["b","Double beef rice skillet","20 min",[["beef85",170],["rice",400],["beans",130],["corn",80],["chile",60]],["Brown the beef and keep the fat in the pan.","Add cold rice and press it down until the bottom crisps.","Stir in beans, corn, chilies, salt and chili powder."]],
  ["b","Honey rice pudding","4 min",[["ghost",35],["rice",350],["honey",30],["milkw",120]],["Warm the cooked rice with the milk until creamy.","Let it cool for a minute, then stir in 1 scoop and the honey.","Easy carbs right after lifting."]]
];
/* ---------- Extra meals the planner can pick from when the day goes off plan ---------- */
const FLEX=[
 ["Chicken and green beans",[["chicken",160,2],["greenb",200],["potato",160,1],["oil",6,3]],["Brown diced boiled potatoes in the oil.","Add drained green beans until they blister.","Add sliced chicken, salt and garlic powder."]],
 ["Double chicken rice bowl",[["chicken",200,2],["rice",150,1],["greenb",120],["chile",30]],["Warm the chicken and green chilies together.","Spoon over the rice with the green beans.","Season with salt, cumin and hot sauce."]],
 ["Lean beef and potatoes",[["beef93",150,2],["potato",280,1],["chile",30],["oil",5,3]],["Fry diced boiled potatoes in the oil until crisp.","Brown the beef with salt and garlic powder.","Toss together with the green chilies."]],
 ["Chicken, corn and black beans",[["chicken",140,2],["beans",130],["corn",80],["rice",100,1],["oil",6,3]],["Warm the oil, then add beans and corn for 3 minutes.","Add diced chicken, chili powder and salt.","Serve over the rice."]],
 ["Rice and black beans",[["rice",260,1],["beans",170],["chile",40],["oil",14,3]],["Warm the beans and chilies in the oil.","Add cumin and salt, then mash a few beans to thicken it.","Spoon over hot rice."]],
 ["Chicken and rice",[["chicken",130,2],["rice",230,1],["oil",12,3]],["Slice the chicken and warm it in the oil.","Season with salt, pepper and garlic powder.","Serve over the rice."]]
];
const SNACK=[
 ["Protein shake",[["ghost",35,2]],["Shake 1 scoop with 6 oz of cold water and ice."]],
 ["Chocolate rice pudding",[["ghost",35,2],["rice",200,1],["oil",5,3]],["Microwave the rice with a splash of water.","Let it cool for a minute, then stir in the whey."]],
 ["Potatoes and a shake",[["ghost",35,2],["potato",300,1],["oil",12,3]],["Air fry diced potatoes with the oil at 400°F for 20 minutes.","Drink the shake on the side."]]
];
/* Smallest and largest sensible portion of each food the planner resizes */
const PORTION={chicken:[60,250],beef85:[80,230],beef93:[80,230],ghost:[17.5,87.5],rice:[50,480],potato:[100,620],sweet:[100,600],oil:[0,40]};
