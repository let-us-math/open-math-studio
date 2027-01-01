course(27,'A radius to the midpoint of a chord bisects its central angle. Work with the minor segment, including a semicircle.',(i,{alt,PI,cos,sin})=>{
let r=i+2,t=[60,90,120,180][i%4],c=r*r*[1,2,3,4][i%4],tag=`radius ${r} and angle ${t}°`;
return [`Circle radius ${r}. The segment lies between the chord and the highlighted arc.`,['Angle θ',0,180,5],t,`For radius ${r}, make the chord length √${c}.`,'Use chord length 2r sin(θ/2).',`Its square is 2r²(1 − cos θ). This gives θ = ${t}°.`,v=>{
let {ray,arc,seg,pt,P,T,R,A,end}=polarPlot(123/r),a=ray(r,90-v/2),b=ray(r,90+v/2),u=v*PI/180;
arc([0,0],r,0,360,A);arc([0,0],r,90-v/2,90+v/2,T,4);seg([0,0],a);seg([0,0],b);seg(a,b,R);seg([0,0],[0,a[1]],A,1,'4 3');pt([0,0],'O',P,0,19);end('Segment = r²(θ − sin θ)/2 in radians',`Chord ≈ ${(2*r*sin(u/2)).toFixed(3)}   ·   Segment ≈ ${(r*r*(u-sin(u))/2).toFixed(3)}`,['Radii','Arc','Chord'])},
[`For ${tag}, find the square of the distance from centre to chord.`,r*r-c/4,'Use half the chord in a right triangle.',`r² − chord²/4 = ${r*r} − ${c}/4 = ${r*r-c/4}.`],
[`Which expression gives minor segment area for ${tag} and any central angle up to 180°?`,alt('Sector minus triangle','Sector plus triangle','Triangle minus sector'),'Identify what the sector contains.','The two radii enclose both the triangle and the segment.'],
[`For ${tag}, find 180 times the arc length divided by π.`,r*t,'Use arc length rπθ/180.',`Multiplying by 180/π leaves ${r} × ${t} = ${r*t}.`]]},
`Equilateral|For a 60° central angle and radius 2, find the triangle perimeter.|6|All sides are radii in length. → Three times 2 is 6.|How many such arcs tile a circle?|Six, since 360/60 = 6.
Quarter circle|For a 90° sector of radius 3, find the triangle area.|4.5|The two radii are perpendicular. → Half of 3 × 3 is 4.5.|Find the segment exactly.|Subtract 9/2 from 9π/4.
Obtuse angle|For radius 4 and angle 120°, find the distance to the chord.|2|Use 4 cos 60°. → The distance is 4/2 = 2.|Does doubling the angle double the chord?|No. Chord length follows sine of the half angle.
Diameter|What is the longest chord in a circle of radius 5?|10|Pass through the centre. → A diameter is twice the radius.|How much area is in either segment?|Half the disk, or 25π/2.
Scaling|Triple a circle radius while keeping the angle fixed. What is the segment area multiplier?|9|Area scales quadratically. → The multiplier is 3².|How does the arc scale?|Its length triples because it is linear in radius.
Inscribed angle|An inscribed angle intercepts a 90° arc. Find its size in degrees.|45|Use half the intercepted arc. → 90/2 = 45.|What if the vertex lies on the minor arc?|The intercepted arc becomes 270°, giving 135°.
Complement|For a 120° minor arc, give the major arc angle in degrees.|240|Subtract from 360°. → 360 − 120 = 240.|Do both arcs have the same chord?|Yes. They share the two endpoints.
Derivation|Derive the minor segment formula for a central angle θ in radians.|!The sector occupies θ/(2π) of the disk.;Multiply by πr² to get r²θ/2.;the triangle contributes (r² sin θ)/2.;Subtract to obtain r²(θ − sin θ)/2.|Use radians for the sector fraction. → Removing the triangle leaves the segment.|What happens at θ = π?|The triangle degenerates. The result is πr²/2.`);
// Interactive deck
if(typeof deck==="function")deck(27,`D With radius 2 make a chord of length 2.|2;60|Two radii and the chord form an equilateral triangle.
Y Shade the sector fraction for a 90° central angle.|16;4|A quarter-turn covers a quarter of the disk.
R Find the central angle when the perpendicular distance from the centre to the chord is half the radius. Use the minor angle.|120;0;15|cos(θ/2) = 1/2, so θ is 120°.
P A diameter of a radius-4 circle centred at the origin lies along the x-axis. Plot its endpoints.|-4,0;4,0|Both endpoints are four units from the centre.
A A segment area is multiplied by 9 under uniform enlargement. Build the square showing the area multiplier.|3;3|All lengths triple.
M Pair a central angle with the inscribed angle intercepting the same arc.|60°:30°;90°:45°;120°:60°;180°:90°|An inscribed angle is half the intercepted arc angle.
H Split a circle into a minor arc of 120° on the left and its complement. Each unit represents 30°.|12;4|Four units give 120° and eight give 240°.
O Derive the area of a minor circular segment.|Convert θ to radians;Calculate sector r²θ/2;Calculate triangle r² sin(θ)/2;Subtract triangle from sector|Removing the triangle leaves the region outside the chord.`,["Equal sides", "A sector fraction", "Halve the angle", "Diameter endpoints", "Enlarge a segment", "Inscribed angles", "The other arc", "Remove the triangle"]);
