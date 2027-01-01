course(29,'Compare the two distances from P. The highlighted curve shows the required locus.',(i,{alt,sqrt})=>{
let mode=i>>1,c=i%2?4:3,a=5,b=sqrt(25-c*c),tag=['bisector','ellipse','hyperbola','parabola'][mode],goal=mode===0?0:mode===1?b:mode===2?c:0,eq=mode===2?`hyperbola with difference ${2*c}`: `${tag} with c = ${c}`,x0=mode===2?c:0;
return [mode===2?'F = (−5, 0), G = (5, 0).':mode===3?`Focus (0, ${c}) and directrix y = −${c}.`:`F = (−${c}, 0), G = (${c}, 0).`,[mode===0?'x at y = 2':mode===1?'y on vertical axis':mode===2?'x on positive axis':'x on curve',mode===2?0:-6,6,.25],goal,
[`On the ${eq}, find x where PF = PG at y = 2.`,`For the ${eq}, find positive y on the vertical axis where PF + PG = 10.`,`For the ${eq}, the focus distance from the centre is 5. Find the positive vertex with distance difference ${2*c}.`,`For the ${eq}, locate the lowest point by adjusting x.`][mode],
['Compare squared distances.','The two equal distances must be 5.','Between the foci the distance difference is twice the displacement.','Minimise x².'][mode],`The required coordinate is ${goal}. `+['Symmetry gives x = 0.',`y² = 25 − ${c*c}.`,'At the vertex the difference is 2x.','The vertex is at the origin.'][mode],
v=>{let {P,T,R,A,G,seg,pt,arc,path,p,end}=polarPlot(21),C=mode===2?5:c,U=mode===3?[0,c]:[-C,0],V=mode===3?[v,-c]:[C,0],Z=[[v,2],[0,v],[v,0],[v,v*v/(4*c)]][mode],dist=u=>Math.hypot(u[0]-Z[0],u[1]-Z[1]);
seg([-8,0],[8,0],G);seg([0,-6],[0,6],G);
if(!mode)seg([0,-6],[0,6],T);
if(mode===1)path(t=>p(5*Math.cos(t*2*Math.PI),b*Math.sin(t*2*Math.PI)),T);
if(mode===2)for(let s of [-1,1])path(t=>p(s*c*sqrt(1+((12*t-6)/b)**2),12*t-6),T);
if(mode===3){seg([-8,-c],[8,-c],A,2,'4 3');path(t=>p(12*t-6,(12*t-6)**2/(4*c)),T)}
seg(U,Z);seg(V,Z,R);pt(U,'F',P,-9,-10);pt(V,mode===3?'D':'G',R,9,16);pt(Z,'P',T,0,-12);end(eq,`Distances ≈ ${dist(U).toFixed(2)} and ${dist(V).toFixed(2)}`,['First distance','Locus','Second distance'])},
[`For the ${eq}, what is the squared distance between ${mode===3?'the focus and its nearest point on the directrix':'the two foci'}?`,4*(mode===2?25:c*c),'Find the horizontal or vertical separation first.',`The separation is ${mode===2?10:2*c}. Square it.`],
[`Which condition defines the ${eq}?`,alt(['Equal distances to two points','Constant sum','Constant absolute difference','Equal distances to a point and a line'][mode],mode===1?'Constant difference':'Constant sum',mode===0?'Fixed distance to one point':'Unrestricted plane'),'Identify what stays constant.','A locus is the set of all positions satisfying its defining constraint.'],
[`For the ${eq}, what is the distance from the origin to ${mode===3?'the focus':mode===2?'the positive vertex':'G'}?`,c,'Use the axis coordinates.',`The relevant point is ${c} units from the origin.`]]},
`Symmetry|For F = (−3, 0), what is PF when P = (0, 4)?|5|Use Pythagoras. → √(9 + 16) = 5.|What if the fixed points coincide?|Every point is equidistant.
Translation|Shift both foci from ±4 horizontally by 3. Find x on the new bisector.|3|Move the midpoint. → The new midpoint has x = 3.|Does the direction change?|Translation preserves perpendicularity.
Ellipse|Find the full minor axis of the ellipse with semi-major axis 5 and focal offset 3.|8|Use b² = 25 − 9. → Twice b is 8.|What if both foci merge?|The ellipse becomes a circle.
Feasibility|Two foci are 8 units apart. What is the least possible distance sum?|8|Use the triangle inequality. → Every point between them attains 8.|What if the sum is smaller?|The locus is empty.
Difference|For foci 10 apart, what is the largest possible absolute difference of distances?|10|Apply the reverse triangle inequality. → The distance between foci bounds the difference by 10.|Where is equality attained?|On the exterior rays and at the foci.
Branches|How many branches has a hyperbola with focal offset 5 and distance difference 8?|2|Either focus can be closer. → The absolute difference gives two symmetric branches.|What if the difference is zero?|The perpendicular bisector remains.
Focus|For focus (0, 3) and directrix y = −3, find y on the parabola at x = 6.|3|Use x² = 12y. → 36/12 = 3.|What is the focal chord parallel to the directrix called?|The latus rectum. Its length here is 12.
Derivation|Prove the locus equation for focus (0, 4) and directrix y = −4.|!Equate the distance to the focus with the distance to the line.;Squaring gives x² + (y − 4)² = (y + 4)².;Expand and cancel y² and 16.;The equation reduces to x² = 16y.|Both distances are nonnegative. → Squaring is reversible here.|Why can no point below the vertex satisfy it?|The left side is nonnegative, so y cannot be negative.`);
// Interactive deck
if(typeof deck==="function")deck(29,`P Plot three points equidistant from (−3, 0) and (3, 0), with heights −2, 0 and 2.|0,-2;0,0;0,2|The perpendicular bisector is x = 0.
G Plot the perpendicular bisector of the segment from (1, −2) to (1, 4).|0;1;l|The midpoint is (1, 1). The bisector is horizontal.
H A point is on the perpendicular bisector of two foci and its distances sum to 10. Split the total.|10;5|Equal distances must both be 5.
I Mark possible sums of distances to two foci 8 units apart.|0,4,7,8,9,10,12;3,4,5,6|The triangle inequality gives a minimum of 8.
C Two foci are 10 apart. Which absolute distance differences produce a nondegenerate hyperbola?|*2;*6;*9;0;10;12|The difference must lie strictly between zero and the focal separation.
M Match the fixed condition to the locus.|Distance sum 12 with foci 8 apart:ellipse;Absolute difference 3 with foci 8 apart:hyperbola;Equal distances to a point and line:parabola|The defining distances determine the conic.
E For focus (0, 1/4) and directrix y = −1/4 choose the locus.|square;abs;down|The focus is above the vertex and x² = 4py with p = 1/4.
O Derive the locus for focus (0, 4) and directrix y = −4.|Equate the two distances;Square both sides;Cancel y² and 16;Obtain x² = 16y|Distances are nonnegative so squaring preserves equivalence.`,["The bisector", "A shifted segment", "Constant sum", "Possible distances", "Two branches", "Recognise the locus", "Focus and line", "The locus equation"]);
