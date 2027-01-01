registerLesson(71,(()=>{
const turn=['Angle θ (°)',-180,180,1],radius=['Modulus r',0,3,.5],degree=['Order n',2,8,1],settings=[
 [['Real x',-3,3,.5],['Imaginary y',-3,3,.5]],[turn,radius],[turn,radius],[turn,radius],[turn,radius],[turn,degree],[degree,['Offset (°)',0,90,5]],[turn,radius]];
function render(a,j,v){
 const {P,T,R,A,G,f,line,dot,label,ring,path,finish}=sketch(),[h,b]=v,d=Math.PI/180,unit=a===6||a===5?125:45,X=x=>280+unit*x,Y=y=>175-unit*y,polar=(u,r)=>[r*Math.cos(u*d),r*Math.sin(u*d)],pt=(u,r)=>{let [x,y]=polar(u,r);return [X(x),Y(y)]};
 const complex=([x,y])=>f(x)+(y< -1e-9?' − ':' + ')+f(Math.abs(y))+'i';
 for(let z=unit===125?-2:-5;z<=(unit===125?2:5);z++){line(X(z),20,X(z),330,z?G:A);if(z)label(X(z),Y(0)+18,z,A,14)}
 for(let z=unit===125?-1:-3;z<=(unit===125?1:3);z++){line(34,Y(z),526,Y(z),z?G:A);if(z)label(X(0)-13,Y(z)+5,z,A,14)}
 label(542,180,'Re');label(280,15,'Im');
 let legend=[[P,'z']],r=a===0?Math.hypot(h,b):a===5?1:b,u=a===0?Math.atan2(b,h)/d:h,
 z=a===0?[h,b]:polar(u,r),eq='z ≈ '+complex(z),cap='Modulus '+f(r)+' · Principal angle '+(r===0?'undefined':f(u===-180?180:u)+'°');
 const arrow=([x,y],col)=>{line(280,175,X(x),Y(y),col,3);dot(X(x),Y(y),col,6)};
 if(a===6){
 let points=Array.from({length:h},(_,k)=>pt(b+360*k/h,1));ring(280,175,unit,A);
 points.forEach(([x,y],k)=>{let [xx,yy]=points[(k+1)%h];line(x,y,xx,yy,T,2);line(280,175,x,y,A,1);dot(x,y,P,5)});
 eq='Target zⁿ = 1   ·   n = '+h;cap='Spacing '+f(360/h)+'° · '+(b*h%360===0?'All vertices are roots':'Rotate back to a root of unity');
 legend=[[P,'Candidate roots'],[T,'Polygon']]
 }else{
 if(a===0){line(X(h),175,X(h),Y(b),T,2,'4 4');line(280,Y(b),X(h),Y(b),T,2,'4 4')}
 if(r<=3&&r>0)ring(280,175,r*unit,A);
 if(a===7){
 ring(X(1),175,90,T);line(X(1),175,X(z[0]),Y(z[1]),R,2.5);dot(X(1),175,T);eq='|z − 1| = 2';cap='Distance from 1 ≈ '+f(Math.hypot(z[0]-1,z[1]))+' · |z| = '+f(r);legend.push([T,'Target circle'],[R,'Distance from 1'])
 }
 if(a>=2&&a<=5){
 const out=a===2?[-z[1],z[0]]:a===3?[z[0],-z[1]]:a===4?polar(u+60,r):polar(u*b,1),
 title=['','','iz','Conjugate','z × cis 60°','z to power '+b][a];
 if(a===2||a===4)path(t=>pt(u+t*(a===2?90:60),r),T,2,50);
 if(a===3)line(X(z[0]),Y(z[1]),X(out[0]),Y(out[1]),R,2,'4 4');
 arrow(out,T);if(Math.hypot(out[0]-z[0],out[1]-z[1])<1e-8)ring(X(z[0]),Y(z[1]),10,T);legend.push([T,title]);cap=title+' ≈ '+complex(out)+(a===5?' · Total turn '+u*b+'°':'')
 }
 arrow(z,P)
 }
 finish(eq,cap,legend,'Equal axis scales · Angles in degrees · Coordinates rounded to four decimals.')
}
return investigation(`Plane|Locate a complex number|Argand diagram|A complex number x + yi is represented by the point (x, y). The modulus is its distance from the origin.
1,1|Place z in quadrant II with real part −2 and modulus √13.|@-2,3|Solve 4 + y² = 13 and choose positive y.|The point is (−2, 3). The other sign puts it in quadrant III.
3,-2|What is the imaginary part of 3 − 2i?|-2|Read the coefficient of i, including its sign.|The imaginary part is the real number −2.
-2,-2|Which number is opposite 2 + 2i across the origin?|2 − 2i~*−2 − 2i~−2 + 2i|Negate both coordinates.|A half-turn changes both signs.
1,2|Find the distance from 1 + 2i to −2 − 2i.|5|Subtract the coordinates before finding the modulus.|The displacements are 3 and 4. Their length is 5.
0,0|Why does zero have no unique argument?|Its modulus is negative~Its angle is 90°~*Every direction with radius zero reaches it|Consider a radius of length zero.|The zero vector has no direction, so its argument is undefined.
#Polar|Choose a direction|Polar coordinates|Write z = r(cos θ + i sin θ). Use principal angles greater than −180° and at most 180°.
0,1|Set the modulus to 2 and place z in quadrant III on the line y = x.|@-135,2|The positive turn would be 225°. Subtract 360°.|The principal angle is −135°. Both coordinates equal −√2.
-90,2|What is the principal angle of −2i in degrees?|-90|The point is directly below the origin.|A clockwise quarter-turn gives −90°.
180,1|Which angle represents −1 under this convention?|−180°~*180°~0°|Check which endpoint is included.|Both half-turns reach −1 but the interval includes only 180°.
60,2|What is the real part for r = 2 and θ = 60°?|1|Multiply the radius by the cosine.|The horizontal coordinate is 2 × 1/2 = 1.
-45,2|Which positive angle below 360° describes the same direction as −45°?|315|Add a complete turn.|The result is 315°. Angles that differ by a whole turn represent the same ray.
#Quarter|Multiply by i|A quarter-turn|The purple point is z. The green point is iz. Compare their angles and distances as z moves.
0,1|Choose z so that iz = 2 on the positive real axis.|@-90,2|Undo an anticlockwise quarter-turn.|The starting number is −2i. The product −2i² equals 2.
30,2|What does multiplication by i do to the modulus?|Doubles it~*Leaves it unchanged~Makes it zero|The modulus of i is 1.|The transformation is a rotation without scaling.
0,2|If z = x + yi, what is iz?|*−y + xi~y + xi~x − yi|Use i² = −1.|Multiplication gives xi + yi² = −y + xi.
45,1|Starting from a non-zero z, how many successive multiplications by i first return you to z?|4|Each turn is 90°.|The first full turn takes four steps.
0,1|Which number equals i raised to the power 2027?|i~−1~*−i|Divide 2027 by 4 and keep the remainder.|The remainder is 3, so the result is i³ = −i.
#Mirror|Reflect a complex point|Conjugation|Conjugation replaces x + yi by x − yi. Compare the two points with the real axis.
45,1|Make the conjugate equal to 3i.|@-90,3|The original point must lie below the axis.|The conjugate of −3i is 3i.
60,2|For z = 1 + √3 i, find z plus its conjugate.|2|The imaginary parts cancel.|The sum is twice the real part, which is 2.
30,2|If the modulus is 2, what is the product of z and its conjugate?|4|Expand (x + yi)(x − yi).|The product is x² + y², the square of the modulus.
0,2|Which points are unchanged by conjugation?|Only zero~*All real numbers~All imaginary numbers|Equate y with −y.|The imaginary coordinate must be zero. Every real point works.
45,1|For which non-zero z is its conjugate equal to 1/z?|*Exactly when the modulus is 1~Whenever z is real~Whenever the modulus is 2|Multiply the equation by z.|The condition is z times its conjugate equal to 1. This is equivalent to unit modulus.
#Product|Combine rotations|A 60° multiplier|Here cis θ means cos θ + i sin θ. The green point is z multiplied by cis 60°.
0,1|Rotate a point of modulus 2 so the green result is 2i.|@30,2|Subtract 60° from the target direction.|The input angle must be 30°. The multiplier has modulus 1.
-60,3|What is the real part of the product for z = 3 cis(−60°)?|3|Add the two arguments.|The final angle is zero and the modulus is 3.
150,1|Find the principal angle in degrees after rotating 150° by 60°.|-150|Bring 210° into the principal interval.|Subtracting 360° gives −150°.
0,1|How many repeated 60° turns first return a non-zero point to itself?|6|Divide a full turn by the turn size.|Six rotations make 360°.
30,2|Replace the multiplier with 2 cis 60°. What is the modulus after three multiplications starting at modulus 2?|16|Each multiplication doubles the current modulus.|The successive moduli are 4, 8 and 16. The total turn is 180°.
#Powers|Multiply the angle|De Moivre’s theorem|The diagram uses modulus 1. A positive integer power n multiplies the angle by n. When the question changes the modulus, raise that modulus to the same power.
10,3|Set n = 3. Choose the smallest positive input angle whose cube equals −1.|@60,3|The first positive half-turn occurs at 180°.|Three turns of 60° produce 180°. The result is −1.
45,4|What is the real part of (cis 45°)⁴?|-1|Multiply the angle by four.|The result is cis 180° = −1.
90,5|Which number equals (cis 90°)⁵?|−1~−i~*i|Reduce 450° by one turn.|The final direction is 90° and the modulus is 1.
30,6|For a starting modulus 2 instead of 1, what is the modulus of the sixth power?|64|Raise the modulus to the sixth power.|Repeated multiplication gives 2⁶ = 64.
30,2|Arrange the proof for positive integer powers of cis θ.|!Check the formula for n = 1;Assume it holds for n = k;Multiply both sides by cis θ;Add the angles to obtain cis((k + 1)θ)|Start with the base case and use induction.|The product rule turns kθ and θ into (k + 1)θ. Induction establishes the formula.
#Roots|Build a regular polygon|Roots of unity|The points are equally spaced around the unit circle. The offset rotates the entire set. Check whether each point raised to n gives 1.
3,15|Set the spacing to 60° and the offset to zero.|@6,0|Divide 360° by the desired spacing.|Six equally spaced points beginning at 1 are the sixth roots of unity.
5,0|What is the spacing between consecutive fifth roots of unity in degrees?|72|Split a full turn into five parts.|The spacing is 360°/5 = 72°.
4,45|With four points and offset 45°, what common value do their fourth powers have?|-1|Multiply the starting angle by 4.|The first angle becomes 180°. Each subsequent angle adds a complete turn.
3,0|What is the sum of the three cube roots of unity?|0|The imaginary parts cancel. Compare the real parts.|The real parts are 1, −1/2 and −1/2. They sum to zero.
5,0|For n greater than one, why must the sum of all nth roots of unity vanish?|Each root has an opposite~*A non-trivial rotation permutes the roots and fixes their sum~Every root is imaginary|Think about a vector unchanged by rotation through 360°/n.|Only the zero vector stays fixed under a non-trivial rotation. The opposite-pair argument fails for odd n.
#Locus|Read a distance equation|Circle of solutions|The dashed green circle contains points at distance 2 from the real number 1. The purple point is your chosen z.
60,1|Place z at the positive real intersection with the green circle.|@0,3|Move two units to the right of 1.|The point is z = 3. The other real intersection is −1.
180,1|What is the smallest possible modulus on the green circle?|1|Find the point closest to the origin.|The nearest point is −1, one unit from the origin.
0,3|What is the largest possible modulus on the green circle?|3|Use the triangle inequality.|The distance from zero is at most 1 + 2 = 3. Equality holds at 3.
90,1.5|Where does the locus meet the imaginary axis?|±2i~±i~*±√3 i|Substitute z = yi into the distance equation.|The condition is 1 + y² = 4. Both signs of √3 work.
60,2|If the modulus is also 2, what is the real coordinate of each intersection?|0.5|Subtract (x − 1)² + y² = 4 from x² + y² = 4.|The subtraction gives 2x − 1 = 0. Both points have real part 1/2.`,
settings,render,`A distance test|What describes equal distances from 1 and −1?|The perpendicular bisector is the imaginary axis.
Half a turn|Why can two angles describe the same point?|Adding 360° leaves both coordinates unchanged.
Reverse the turn|What multiplier turns clockwise through 90°?|The reciprocal of i is −i.
A second mirror|How do you reflect in the imaginary axis?|Negate the conjugate to obtain −x + yi.
Undo the scale|Invert 2 cis 60°.|Multiply by 0.5 cis(−60°) to restore both length and angle.
A triple angle|Find cos 3θ by expanding (cos θ + i sin θ)³.|The real part is cos³ θ − 3 cos θ sin² θ.
The missing vertex|Remove 1 from the nth roots of unity for n greater than one. What sum remains?|The total was zero, so the sum is −1.
Exact intersections|Find both imaginary coordinates in the final problem.|Substituting x = 1/2 gives y² = 15/4, so y = ±√15/2.`,'Angles use degrees. Principal angles are in (−180°, 180°].')
})());
// Interactive deck
if(typeof deck==="function")deck(71,`P Plot z in quadrant II with real part −2 and modulus √13.|-2,3|The squared imaginary part is 9. Choose its positive root.
R Set the argument of −1 + i.|135;0;15|The point is in quadrant II with reference angle 45°.
V Construct the image of 2 + 3i after multiplication by i.|-3,2;-3,0;0,2;1,1|Multiplication by i maps (x,y) to (−y,x).
M Match each complex number to its conjugate.|2 + i:2 − i;−i:i;3:3;−2 − 3i:−2 + 3i|Negate only the imaginary component.
F Starting with argument 30°, multiply by a number of argument 60° and square the result. Find the unreduced angle.|30;180;+60;×2|The product has argument 90°. Squaring doubles it.
I Mark positive integer exponents n where iⁿ is real.|1,2,3,4,5,6,7,8;1,3,5,7|Even powers alternate between −1 and 1.
D On the unit circle make the chord joining consecutive fourth roots of unity.|1;90|The four roots are equally spaced in angle.
C Select the points on ∣z − 1∣ = 2.|*3;*−1;*1 + 2i;*1 − 2i;2i;1|Each chosen point lies two units from (1, 0).`,["Locate a complex point", "Argument", "Multiply by i", "Conjugate pairs", "Add arguments", "Powers of i", "The root polygon", "A circle locus"]);
