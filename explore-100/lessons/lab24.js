course(24,'Rotate a unit arrow anticlockwise for positive angles. The second rotation starts where the first ends.',(i,{alt,cos,sin,PI})=>{
let a=[30,45,60,90,120,150,210,315][i],t=[90,180,0,270,180,90,360,360][i],b=t-a,x=Math.round(cos(t*PI/180)),y=Math.round(sin(t*PI/180)),tag=`${a}° then ${b}°`;
return [`First rotate by ${a}°. The control adds β.`,['β in degrees',-180,180,5],b,`After ${a}°, set β so the signed sum is exactly ${t}°.`,'Subtract the first turn.',`β = ${t}° − ${a}° = ${b}°.`,v=>{
let {P,T,R,A,G,seg,ray,arc,pt,end}=polarPlot(125),u=ray(1,a),z=ray(1,a+v);
arc([0,0],1,0,360,A);seg([-1.3,0],[1.3,0],G);seg([0,-1.1],[0,1.1],G);seg([0,0],u,P);seg([0,0],z,T);arc([0,0],.58,a,a+v,R,3);seg(z,[z[0],0],R,1,'4 3');pt(u,'',P);pt(z,'',T);end(`θ = ${a}° + (${v}°)`,`Final coordinates ≈ (${fmt(+z[0].toFixed(3))}, ${fmt(+z[1].toFixed(3))})`,['First turn','Result','Second arc'])},
[`For ${tag}, find the final horizontal coordinate.`,x,'Use cosine of the total turn.',`cos ${t}° = ${x}.`],
[`Which expression gives the final vertical coordinate for ${tag}, and for all angles α and β?`,alt('sin α cos β + cos α sin β','sin α sin β','cos α cos β − sin α sin β'),'Rotate both components of the first arrow.','The horizontal component contributes cos α sin β and the vertical contributes sin α cos β.'],
[`For ${tag}, undo the second turn and repeat the first in its place. What is the new total in degrees?`,2*a,'Use two copies of the first turn.',`α + α = ${2*a}°.`]]},
`Projection|After 30° then 60°, what is the dot product with the original horizontal arrow?|0|Use the final x-coordinate. → The final arrow is vertical, perpendicular to the original.|Why does a rotation preserve length?|The rotated basis vectors are perpendicular unit vectors, so the sum of squared components is unchanged.
Half turns|How many repetitions of a 45° turn first complete one full revolution?|8|Use 360°. → 360/45 = 8.|Why does adding 180° reverse both coordinates?|A half turn sends each point to the opposite end of its diameter.
Undo|What is cos²60° + sin²60°?|1|Rotate back by −60°. → The resulting x-coordinate is cos 0° = 1.|Can two different angle sums give the same arrow?|Yes. Their difference must be a whole multiple of 360°.
Quarter turns|A 90° anticlockwise turn maps (3, 5) to what x-coordinate?|-5|Use the rotated vertical basis. → (x, y) becomes (−y, x).|What if you turn clockwise instead?|The inverse rule is (x, y) ↦ (y, −x).
Quadrants|What is twice cos 120°?|-1|Reflect 60° across the vertical axis. → The cosine changes sign to −1/2.|What is sin 120°?|Reflection leaves the height unchanged, giving √3/2.
Difference|Evaluate 2 sin(150° − 120°).|1|Subtract angles first. → Twice sin 30° is 1.|How is the sine difference rule obtained?|Replace β by −β. Cosine is even and sine is odd.
Periodicity|What is the least positive number of 210° turns returning to the start?|12|Reduce 210/360. → The fraction is 7/12, so twelve turns are needed.|How many complete revolutions have elapsed?|Twelve turns of 210° give 2520°, or seven revolutions.
Composition|Derive the cosine addition rule using a rotated basis.|!Start with the vector (cos α, sin α).;Rotate the two coordinate axes by β.;Their horizontal components are cos β and −sin β.;Weight by the original coordinates to get cos(α + β) = cos α cos β − sin α sin β.|Follow the horizontal projections. → The minus sign comes from rotating the upward unit vector to the left.|Set β equal to α. What follows?|cos 2α = cos²α − sin²α = 1 − 2 sin²α.`);
// Interactive deck
if(typeof deck==="function")deck(24,`R Begin at 30° and add a positive turn of 60°.|90;30;15|The sum points straight up.
V Compose two quarter-turns on (1, 1). Walk from the origin to the final vector.|-1,-1;-1,0;0,-1;2,1|A half-turn negates both coordinates.
M Match each rotation to the image of (1, 0).|90°:(0, 1);180°:(−1, 0);270°:(0, −1)|Apply successive quarter-turns.
P Plot the images of (2, 1) after 90° and 180° anticlockwise rotations.|-1,2;-2,-1|The first map sends (x, y) to (−y, x).
W Fit 2 sin(2πt/8 + π/2) using a positive delay below one period.|2;6;8|An advance of two is a delay of six.
I Select every starting angle whose sum with 30° has negative sine.|0,60,120,150,180,240,300,330;4,5,6|The final angle must lie strictly between 180° and 360°.
F Starting at 45°, double the angle then add a quarter-turn.|45;180;×2;+90|Two 45° turns plus 90° make 180°.
O Derive cos(α + β).|Write (cos α, sin α);Rotate each basis vector by β;Take horizontal components cos β and −sin β;Combine as cos α cos β − sin α sin β|The vertical basis vector moves to the left for small positive β.`,["Compose two turns", "Two quarter-turns", "Rotate the axes", "Track coordinates", "Delay or advance?", "Sign after rotation", "Double then rotate", "Horizontal projections"]);
