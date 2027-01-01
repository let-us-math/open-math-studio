workshop(23,'Fix angle A at 30°. Draw AC of length b and let B move along the positive horizontal ray from A. The circle centred at C has radius a = BC.',(i,{graph,alt,sqrt})=>{
let b=2*(i+2),h=b/2,u=b*sqrt(3)/2,tag=`b = ${b}`,count=a=>a<h?0:a===h||a>=b?1:2;
return [`Base test ${i+1}`,`Use ${tag}. Count only triangles with three distinct vertices.`,['Radius a',0,b+2,.5],h,`For ${tag}, set the smallest a that forms a triangle.`,'The shortest route to the ray is perpendicular.',`The altitude is ${b} sin 30° = ${h}. At this radius the circle touches the ray.`,a=>{
let {P,T,R,I,F,A,add,line,label,dot,finish}=sketch(),s=108/(b+2),X=x=>183+x*s,Y=y=>180-y*s,r=sqrt(Math.max(0,a*a-h*h)),xs=a<h?[]:a===h?[u]:[u-r,u+r].filter(x=>x>1e-8);
line(24,180,536,180,A,1,'4 4');line(183,180,536,180,I,2);line(183,180,X(u),Y(h),P,3);
add('<circle cx="'+X(u)+'" cy="'+Y(h)+'" r="'+a*s+'" fill="none" stroke="'+T+'" stroke-width="2"/>');
line(X(u),Y(h),X(u),180,A,2,'4 3');
xs.forEach((x,j)=>{line(X(u),Y(h),X(x),180,R,2.5);dot(X(x),180,R,5);label(X(x),207,j?'B₂':'B₁',R)});
dot(183,180,P);dot(X(u),Y(h),P);label(167,200,'A');label(X(u),Y(h)-12,'C');label(276,323,`a = ${a}   ·   ${count(a)} valid triangle${count(a)===1?'':'s'}`);
finish(`A = 30°   ·   AC = ${b}`,`Radius ${a}, altitude ${h}, triangles ${count(a)}`,[[P,'Fixed side'],[T,'Circle'],[R,'Possible BC']])},[
[`For ${tag}, how many integer values of a produce two triangles?`,h-1,'Count strictly between the altitude and b.',`Only radii strictly between ${h} and ${b} give two intersections on the open ray. There are ${h-1} integers.`],
[`For ${tag}, why is there only one valid triangle at a = ${b}?`,alt('One intersection is A','The circle misses the line','The circle is tangent'),'Check the distance from C to A.',`AC = ${b}. Taking B = A gives a zero side, leaving one ordinary triangle.`],
[`For ${tag} and a = ${b}, what is angle B in degrees?`,30,'Compare the lengths opposite A and B.',`The equal sides a and b force B = A = 30° in the nondegenerate triangle.`],
[`For ${tag} and a = ${h+1}, find the square of the distance between the two possible B points.`,4*((h+1)**2-h*h),'The altitude bisects the chord. Apply Pythagoras to half of it.',`The square of the full chord is 4(${(h+1)**2} − ${h*h}) = ${4*(2*h+1)}.`]]]},
`Why is there one triangle at tangency?|The radius is perpendicular to the ray, making B a right angle. There is only one contact point.
What do the two possible angles at B add to?|They are supplementary. Their sine values agree and their cosines have opposite signs.
Can an obtuse given angle produce two valid triangles?|No. The foot of the perpendicular lies behind the ray endpoint, so distance increases along the ray.
How does scaling both sides by a common positive factor affect the count?|The altitude and both side lengths scale together. Every comparison stays the same.
At a = b, find angle C.|The other two angles are 30° each, leaving 120°.
What if the ray were replaced by the entire line?|Above the altitude there would always be two intersections, including those behind A. These need not produce the specified angle.
What happens to the two triangles as a approaches the altitude from above?|Their B points approach the foot of the altitude. The two configurations merge into one right triangle.
For any acute angle A, what is the exact condition for two triangles?|The altitude b sin A must be strictly below a and a must be strictly below b. Then both intersections lie on the positive ray.`,["Prove the condition for exactly two triangles for an acute given angle A and known lengths a and b.", "!Drop the perpendicular of height h = b sin A to the ray.;Two intersections with its full line require a above h.;The nearer intersection is on the open ray only if √(a² − h²) is below b cos A.;Squaring and using h² + b² cos² A = b² gives the extra requirement a below b.", "The nearer intersection must lie beyond A on the ray.", "The strict conditions are h below a and a below b. Equality gives tangency or a degenerate triangle."]);
// Interactive deck
if(typeof deck==="function")deck(23,`R A ray forms the given acute angle. Set it so a side of 10 has perpendicular height 5.|30;90;15|The sine is 1/2. Use the acute solution.
I For b = 6 and A = 30°, mark the integer a values giving two triangles.|1,2,3,4,5,6,7;3,4|The altitude is 3. Two triangles require 3 below a below 6.
D A circle of radius 4 cuts a ray in two points 4 apart. Set the minor central angle.|4;60|A chord equal to the radius forms an equilateral triangle.
P A circle centred at (0, 3) has radius 5. Plot both intersections with the full horizontal axis.|-4,0;4,0|The horizontal distance is √(25 − 9) = 4.
M Match a to the number of valid triangles when b = 12 and A = 30°.|5:0;6:1;8:2|The altitude is 6. Equality gives a right triangle.
H A = 30° and a = b. Split the remaining 150° between B on the left and C on the right in tens of degrees.|15;3|Equal sides give B = 30°, leaving 120° for C.
C When can the ambiguous case give two triangles? Choose every necessary condition for positive sides.|*A acute;*a below b;*a above b sin A;a equal to b;A obtuse|The circle has to cross the open ray twice.
O Prove why the smaller intersection disappears at a = b for acute A.|Compare AC with radius a;Set AC = a;Recognise A lies on the circle;Discard B = A because the base is zero|Only the farther point gives a triangle.`,["Height of the ray", "Two possible triangles", "Two circle contacts", "Intersect the full line", "Count valid shapes", "The isosceles case", "Necessary conditions", "A vanishing side"]);
