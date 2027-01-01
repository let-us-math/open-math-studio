registerLesson(2,(()=>{
const r=['Root r',-3,3,.25],k=['Level k',-4,4,.25];
const settings=[[r],[['Scale a',-3,3,.25]],[r],[r],[r],[['Contact t',-2,2,.25]],[k],[['Constant c',-4,4,.25]]];
function render(i,j,[u]){
 const {P,T,R,A,G,f,add,line,label,dot,finish}=sketch();
 const [a,b,c,d,eq,H,roots]=[
 [1,1-u,-2-u,2*u,'(x + 2)(x − 1)(x − r)',12,[-2,1,u]],
 [u,0,-4*u,0,'ax(x² − 4)',12,[-2,0,2]],
 [1,-2*u-1,u*u+2*u,-u*u,'(x − r)²(x − 1)',18,[u,u,1]],
 [1,-3*u,3*u*u,-u*u*u,'(x − r)³',12,[u,u,u]],
 [1,-1-u,u-6,6*u,'(x + 2)(x − 3)(x − r)',20,[-2,3,u]],
 [1,0,-3,0,'x³ − 3x',6,[]],
 [1,0,-3,0,'x³ − 3x',6,[]],
 [1,0,-3,u,'x³ − 3x + c',8,[]]][i];
 const g=x=>((a*x+b)*x+c)*x+d,m=x=>(3*a*x+2*b)*x+c,X=x=>280+62*x,Y=y=>170-138*y/H;
 for(let x=-4;x<=4;x++){line(X(x),32,X(x),308,x?G:A);if(x)label(X(x),328,f(x))}
 for(let y=-H;y<=H;y+=H/2){line(32,Y(y),528,Y(y),y?G:A);label(27,Y(y)+5,f(y),A,13,'end')}
 add('<defs><clipPath id="cubeWindow"><rect x="32" y="32" width="496" height="276"/></clipPath></defs><g clip-path="url(#cubeWindow)">');
 add('<path d="M32 '+Y(g(-4))+' C'+X(-4/3)+' '+Y(g(-4)+8*m(-4)/3)+' '+X(4/3)+' '+Y(g(4)-8*m(4)/3)+' 528 '+Y(g(4))+'" stroke="'+P+'" stroke-width="3.5" fill="none"/>');
 if(i===5){const L=x=>g(u)+m(u)*(x-u);line(32,Y(L(-4)),528,Y(L(4)),R,2);dot(X(u),Y(g(u)),T)}
 if(i===6)line(32,Y(u),528,Y(u),R,2,'6 3');
 if(i>=6)for(let x of [-1,1])dot(X(x),Y(g(x)),T);
 if(a)for(let x of new Set(roots))dot(X(x),170,roots.filter(z=>z===x).length>1?R:T);
 if(i===1)dot(X(1),Y(g(1)),R);
 add('</g>');
 const status=i===5?'Slope = '+f(m(u)):i===6?'Level y = '+f(u):!a?'Every x is a zero':i===1?'P(1) = '+f(g(1)):'P(0) = '+f(d);
 label(280,21,status,P,16);
 finish('P(x) = '+eq,settings[i][0][0]+' = '+f(u)+' · '+status,[[P,'Polynomial'],[T,i>=6?'Turning points':i===5?'Contact':'Simple zero'],[R,i===6?'Level':i===5?'Tangent':i===1?'Sample point':i===7?'':'Repeated zero']].filter(z=>z[1]));
}
return investigation(`Factors|Find the missing zero|Moving root|Two zeros are fixed at −2 and 1. Move the third zero r and watch the vertical intercept.
0|Adjust r until the graph passes through (0, 6).|@3|Substitute zero into all three factors.|P(0) = 2(−1)(−r) = 2r, so 2r = 6.
-1|For r = −1, what is P(2)?|12|Evaluate the factors separately.|The product is 4 × 1 × 3 = 12.
2|For r = 2, where is P positive between consecutive roots?|*Between −2 and 1~Between 1 and 2~Neither interval|Test x = 0 and x = 1.5.|At zero the product is positive. At 1.5 only the last factor is negative.
1|How many distinct real zeros remain when r = 1?|2|Count different positions on the axis.|The factor (x − 1) occurs twice. Only −2 and 1 are distinct.
0|A student knows P(1) = 0. How many real r satisfy that clue alone, without slider limits?|One~Two~*Infinitely many|Which factor vanishes independently of r?|The fixed factor x − 1 is zero at 1 for every r.
#Scale|A fourth clue|Vertical scaling|Every nonzero scale a gives the same three roots. The red point tracks P(1).
1|Choose a so the red point reaches (1, 6).|@-2|At x = 1 the unscaled value is −3.|Solving −3a = 6 gives a = −2.
2|If a = 2, what is the coefficient of x in the expanded polynomial?|-8|Multiply ax by both terms.|P(x) = 2x³ − 8x.
-1|When a changes from 1 to −1, what happens to the curve?|It shifts down~*It reflects across the x-axis~It keeps every point fixed|Compare outputs for each input.|Every output changes sign and the zeros stay fixed.
0|Why does a = 0 have to be excluded from the cubic family?|There are no roots~The function is undefined~*The leading term disappears|Check what remains after multiplying by zero.|P is then identically zero and has no cubic term.
1|A cubic in this family passes through (3, 30). Find P(−1).|6|First calculate P(3) in terms of a.|15a = 30 gives a = 2. Then P(−1) = 2(−1)(−3) = 6.
#Multiplicity|Touch or cross?|Double root|The squared factor is nonnegative. Investigate how the third factor determines the sign.
-1|Move the double root so it merges with the simple root.|@1|The simple factor is x − 1.|At r = 1 all three factors are x − 1.
-2|At r = −2, what is the sign on both sides very close to −2?|*Negative~Positive~Different on each side|Near −2, compare x to 1.|The square is positive away from −2 and x − 1 is negative.
2|For r = 2, is the point (2, 0) a local maximum or minimum?|Maximum~*Minimum~Neither|Check nearby values with x greater than 1.|The product is positive on either side and zero at 2.
-2|If the graph passes through (0, −4), how many possible real values of r are there?|2|Write P(0) as a square with a minus sign.|−r² = −4 gives r = 2 or −2.
0|For r different from 1, arrange a proof that the graph touches the axis at r without crossing.|!Choose a small interval around r that excludes 1.;On this interval x − 1 has a fixed nonzero sign.;The squared factor is positive except at r, where it vanishes.;Thus P is zero at r with the same sign on both sides.|First isolate the repeated root.|The factor of even multiplicity produces no change of sign.
#Inflection|A flat crossing|Triple root|Shift a cube along the horizontal axis. Compare a horizontal tangent with a change of direction.
0|Slide the triple root until P(0) = 8.|@-2|Take the real cube root of 8.|−r = 2, so r = −2.
1|At r = 1, calculate P(1.5).|0.125|Cube the distance with its sign.|(1.5 − 1)³ = 1/8.
1|Which feature at x = 1 distinguishes this triple root from a double root?|A horizontal tangent~*A change of sign~A zero output|Check P(0.9) and P(1.1).|A signed cube changes from negative to positive. A squared factor alone cannot change sign.
-1|When r = −1, find the coefficient of x².|3|Expand (x + 1)³.|The expansion is x³ + 3x² + 3x + 1.
2|At a triple root, which derivative is the first to have a nonzero value? Give its order.|3|Differentiate the shifted cube repeatedly.|The first two derivatives vanish at r. The third derivative is 6.
#Coefficients|Read roots from coefficients|Viète’s relations|A monic cubic has leading coefficient 1. Its roots are −2, 3 and r, counted with multiplicity.
2|Choose r so the x² term disappears.|@-1|The coefficient of x² is minus the sum of the roots.|The sum is 1 + r, which vanishes at −1.
-1|For r = −1, what is the coefficient of x?|-7|Add the products of the three pairs of roots.|(−2)(3) + (−2)(−1) + 3(−1) = −7.
1|If the constant term is 12, what is the third root?|2|The constant is minus the product of the roots.|6r = 12 gives r = 2.
0|Can the coefficients of x² and x both vanish for the same real r?|Yes, at −1~Yes, at 6~*No|Compare the two linear conditions on r.|The coefficients are −1 − r and r − 6. They vanish at different inputs.
-1|When the x² term vanishes, find the sum of the squares of the three roots.|14|Use the roots or square their sum.|The roots are −2, 3 and −1. Their squares add to 4 + 9 + 1 = 14.
#Tangency|One point counts twice|Moving tangent|The tangent to P(x) = x³ − 3x at t has slope 3t² − 3. Look for a second intersection.
0|Move t to the positive input where the tangent is horizontal.|@1|Set the slope to zero.|3t² = 3 gives ±1. Only 1 is positive.
-1|At t = −1, what is the height of the horizontal tangent?|2|Evaluate P at −1.|P(−1) = −1 + 3 = 2.
1|At t = 1 the tangent meets the curve again at which x?|-2|Factor x³ − 3x + 2 using the double root 1.|The difference from the tangent factors as (x − 1)²(x + 2).
0.5|For t = 1/2, find the other intersection’s x-coordinate.|-1|Subtracting a line leaves the x² coefficient zero.|The three roots sum to zero. Two are 1/2, so the other is −1.
0|At t = 0 why is there no separate second point?|The tangent is vertical~*The difference is x³~The curve has no real zeros|Subtract the line y = −3x.|All three roots of the difference coincide at the origin.
#Thresholds|Count intersections|Moving level|A horizontal line y = k cuts the cubic. Count distinct intersections, including any point of tangency once.
0|Raise the line until it touches the left turning point.|@2|Evaluate P(−1).|The left turning point is (−1, 2).
0|How many distinct real solutions does x³ − 3x = 0 have?|3|Factor out x.|The solutions are 0 and ±√3.
-2|For k = −2, how many distinct intersections are there?|2|Check where the level is tangent.|The equation becomes (x − 1)²(x + 2) = 0 with two distinct roots.
3|For k = 3, which interval contains the unique solution?|Between −2 and −1~Between 1 and 2~*Between 2 and 3|Compare P(2) and P(3) with 3.|P(2) = 2 and P(3) = 18. The left maximum is only 2 and the right branch increases.
1|For which k are there three distinct real roots?|−2 ≤ k ≤ 2~*Strictly between −2 and 2~All real k|Exclude both tangencies.|Between the two critical heights, each of the three monotone branches meets the line exactly once.
#Reconstruction|Recover the hidden cubic|Constant shift|A monic cubic has no x² term and its x coefficient is −3. Recover c from a repeated root.
-1|Choose c so that the curve touches the axis at x = 1.|@2|The turning points stay fixed horizontally as c changes.|P(1) = c − 2 and the slope at 1 is zero. Hence c = 2.
2|For c = 2, compute P(−3).|-16|Use the factorisation or substitute directly.|−27 + 9 + 2 = −16.
-2|Which factorisation corresponds to c = −2?|*(x + 1)²(x − 2)~(x − 1)²(x + 2)~(x + 2)²(x − 1)|Locate the double root and check the constant.|The left maximum lies on the axis at −1. The remaining root is 2.
1|For how many integer values of c does the cubic have three distinct real roots?|3|Require the peak to be positive and the trough negative.|c + 2 must be positive and c − 2 negative. Only −1, 0 and 1 qualify.
0|Drop the monic condition. Order the steps to recover a cubic with a double zero at 1, a zero at −2 and P(0) = 6.|!Use the zeros to write P(x) = a(x − 1)²(x + 2).;Insert x = 0 to obtain P(0) = 2a.;Solve 2a = 6 to get a = 3.;Expand to obtain P(x) = 3x³ − 9x + 6.|Account for all three factors before using the extra point.|The root data fix the factors. The point fixes the one remaining scale, so the cubic is unique.`,
settings,render,`Recover a parameter|For which real s can the value P(s) determine r uniquely?|For s other than −2 and 1, divide by (s + 2)(s − 1) and subtract the quotient from s. At either fixed zero you learn nothing about r.
Insufficient evidence|If a cubic has three specified distinct roots, can you always prescribe its value at a fourth distinct input?|Any nonzero real value fixes the scale. Zero would require four distinct roots, impossible for a cubic.
A second stationary point|Locate the other stationary point when r differs from 1.|The derivative factors as (x − r)(3x − r − 2). The other input is (r + 2)/3, one third of the way from r to 1.
Beyond the cube|What happens at a root of multiplicity five?|The fifth power changes sign. The first four derivatives vanish there and the fifth is nonzero, provided the remaining factor is nonzero there.
Root gaps|For any three real roots with sum zero, how does their sum of squares constrain the linear coefficient of a monic cubic?|Squaring the sum shows that the linear coefficient is minus half the sum of squares. It cannot be positive, and vanishes only for three zeros.
A second tangent|For P(x) = x³ − 3x, how many distinct tangents pass through (2, 2)?|The tangent at 2 passes through the point. Any other tangent must have −2t = 2, so t = −1. Their slopes are 9 and 0.
Change the scale|For positive a, find the range of k giving three distinct solutions of x³ − 3a²x = k.|Substitute x = au and divide by a³. The new level k/a³ must lie strictly between −2 and 2. Thus abs(k) is less than 2a³.
An integer challenge|Which integer c give three integer roots of x³ − 3x + c, counting repetitions?|Only −2 and 2. Three real roots require abs(c) at most 2. For c = 0 two roots are irrational. For c = ±1 neither possible integer root ±1 works. Both endpoints factor as above.`,'The horizontal axis uses one unit per grid column. Read the vertical scale separately in each chapter. The plot shows a fixed window, so parts of the curve may lie outside it.')
})());
// Interactive deck
if(typeof deck==="function")deck(2,`X Factor the monic cubic with zeros −2, 1 and 3 by placing its roots.|-2;1;3|Roots contribute x + 2, x − 1 and x − 3.
F Compute 2(x² − 4) at x = 3. Use all three operations.|3;10;²;-4;×2|Square, subtract four and double.
E Near a double root at zero, which local model touches from above and turns smoothly?|square;cube;abs|A positive square is smooth. Absolute value has a corner.
P On y = (x − 1)³ mark the flat crossing and the two points where y = ±1.|0,-1;1,0;2,1|The three inputs sit one unit apart.
B Pick three distinct integer roots from the weights so their sum cancels the x² coefficient of a monic cubic. Use exactly three weights.|0;-3;1;2;5|−3, 1 and 2 have zero sum.
G Fit the tangent to y = x³ − 3x at x = 1.|0;-2;l|Its slope is 3x² − 3 = 0 and the height is −2.
I For which levels k does x³ − 3x = k have three distinct solutions?|-3,-2,-1,0,1,2,3;2,3,4|The two turning heights are ±2. Exclude both ends.
O Recover a cubic with a double zero at 1, a zero at −2 and value 6 at 0.|a(x − 1)²(x + 2);P(0) = 2a;2a = 6;a = 3|The two zeros set the factors. One extra point fixes the multiplier.`,["Three crossings", "Recover the scale", "Touch or cross?", "A flat crossing", "The missing coefficient", "Horizontal contact", "Between turning heights", "The fourth clue"]);
