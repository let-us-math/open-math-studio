course(26,'Count each distinct solution of sin x = c once. A filled endpoint is included. Work in degrees.',(i,{graph,alt,sin,PI})=>{
let c=[0,.5,1,-.5,-1,0,.5,1][i],h=90*(i+1),eq=`sin x = ${c}`,roots=Array.from({length:721},(_,x)=>x).filter(x=>Math.abs(sin(x*PI/180)-c)<1e-8),count=t=>roots.filter(x=>x<=t).length;
return [`Solve ${eq} on [0°, H].`,['End H',0,720,15],h,`Set H to ${i+1} quarter-turns for ${eq}.`,'A quarter-turn is 90°.',`H = ${h}° includes ${count(h)} solutions.`,v=>graph(eq,[0,720,-2,2],[x=>sin(x*PI/180),()=>c],roots.filter(x=>x<=v).map(x=>[x,c]),`H = ${v}°   ·   ${count(v)} solutions`,['Sine','Level','Included'],[[v,-2,v,2]]),
[`How many solutions of ${eq} lie in [0°, ${h}°)?`,count(h-1),'Exclude the right endpoint.',`The included angles are ${roots.filter(x=>x<h).join(', ')||'none'} degrees.`],
[`For ${eq} at H = ${h}°, does closing the right endpoint add a solution?`,alt(roots.includes(h)?'Yes':'No',roots.includes(h)?'No':'Yes','It adds two'),'Evaluate sine at H.',`sin ${h}° = ${Math.round(sin(h*PI/180))}. Compare this with ${c}.`],
[`For ${eq}, how many new solutions appear when [0°, ${h}°] extends by one full turn?`,Math.abs(c)===1?1:2,'Count on a half-open cycle.','An extreme height occurs once per turn. Every interior height occurs twice.']]},
`Endpoints|Count the solutions of sin x = 0 in [0°, 360°].|3|List the half-turns. → Include 0°, 180° and 360°.|Why count 0° and 360° separately?|They are different real inputs even though the arrows coincide.
Reference angle|What is the larger solution of sin x = 1/2 in the first turn, in degrees?|150|Reflect 30° about 90°. → 180 − 30 = 150.|How do you generate all solutions?|Add any whole multiple of 360° to either 30° or 150°.
Tangency|How many distinct solutions has sin x = 1 on [−90°, 90°]?|1|Locate the top of the wave. → Only 90° reaches 1.|Why is the peak counted only once?|The two inverse branches meet at the same input.
Negative level|Give the smallest positive angle with sine −1/2, in degrees.|210|Use the third quadrant. → 180 + 30 = 210.|Where is the other solution in that turn?|The fourth-quadrant input is 360° − 30° = 330°.
Trough|How many solutions has sin x = −1 on [0°, 1080°]?|3|There is one trough per cycle. → They occur at 270°, 630° and 990°.|What if the level falls to −1.01?|No real solutions remain since sine is bounded below by −1.
Frequency|Count zeros of sin(2x) in [0°, 360°).|4|Zeros are 90° apart. → Count 0°, 90°, 180° and 270°.|What if the upper endpoint is included?|360° adds a fifth solution.
Squared sine|Count solutions of sin²x = 1/4 on [0°, 360°).|4|Take both square roots. → Each of the two levels contributes twice.|What error loses half the solutions?|Taking only the positive square root discards the negative level.
General count|Count solutions of sin x = 1 on [0°, 360n°] for a positive integer n.|!Write x = 90° + 360°k with integer k.;The lower bound forces k ≥ 0.;The upper bound gives k ≤ n − 1 because k is integral.;Thus k takes n values and there are n solutions.|Count the possible integers. → Each turn contributes one peak strictly inside the turn.|Does this formula hold for level zero?|No. Multiples of 180° include both endpoints, giving 2n + 1 solutions.`);
// Interactive deck
if(typeof deck==="function")deck(26,`I Mark all zeros of sin x in [0°, 360°).|0,90,180,270,360;0,2|The right endpoint is open.
R Find the second-quadrant solution of sin x = 1/2.|150;30;15|Reflect 30° across the vertical axis.
E Choose the curve which reaches its first positive maximum at π/2 and vanishes at 0.|sine;cos;line|The sine peaks one quarter-turn after zero.
W Build a wave of amplitude 2 and period 4 that first hits −2 at t = 1. Use a delay below one cycle.|2;2;4|A half-period delay reverses the sine.
T Sine values at successive quarter-turns are shown. Mark the troughs.|0,1,0,-1,0,1,0,-1,0;3,7;0|One trough occurs per cycle.
M Match the level of sin x on [0°, 360°] to the number of solutions.|0:3;1:1;0.5:2;2:0|Only level zero includes both endpoints.
C Select the angles solving sin² x = 1/4.|*30°;*150°;*210°;*330°;90°;270°|Take both positive and negative square roots.
O Count solutions to sin x = 1 from 0° through 360n°.|Write 90° + 360°k;Require k ≥ 0;Bound k by n − 1;Count n integers|Every turn contains one interior maximum.`,["Count endpoints", "Reference angles", "First peak", "Reverse the wave", "Repeated troughs", "Count by height", "Both signs", "Across n cycles"]);
