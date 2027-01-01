registerLesson(41,(()=>{
const x=['Position a',-2,2,.25],h=['Step h',-1,1,.05],s=['Time t',0,3,.25];
const settings=[[h,x],[h,x],[x],[x],[x],[h],[s],[x]];
function render(a,j,v){
 const {P,T,R,A,G,f,add,line,label,dot,path,finish}=sketch(),sec=[0,1,5].includes(a),u=a===5?0:sec?v[1]:v[0],h=sec?v[0]:0,
 fun=a===4?z=>z*z*z-3*z:a===5?Math.abs:z=>z*z, m=a===4?3*u*u-3:a===5?null:2*u,
 lhs=a===6?-.5:a===3?-6:-3.5,rhs=a===3?6:3.5,lo=a===3?-2.1:a===5?-1:a===4?-5:-3,hi=a===3?5:a===5?4:a===4?5:10,
 X=z=>45+480*(z-lhs)/(rhs-lhs),Y=z=>314-284*(z-lo)/(hi-lo);
 for(let z=Math.ceil(lhs);z<=rhs;z++){line(X(z),30,X(z),314,z?G:A);if(z)label(X(z),Y(0)+19,z,A,14)}
 for(let z=Math.ceil(lo);z<=hi;z++){line(45,Y(z),525,Y(z),z?G:A);if(z&&(a===5||z%2===0))label(X(0)-15,Y(z)+5,z,A,14)}
 label(537,Y(0)+5,a===6?'t':'x');label(X(0),19,a===6?'s':'y');
 add('<defs><clipPath id="rectLab"><rect x="45" y="30" width="480" height="284"/></clipPath></defs><g clip-path="url(#rectLab)">');
 const ray=(s,col,w=2,d='')=>line(X(lhs),Y(fun(u)+s*(lhs-u)),X(rhs),Y(fun(u)+s*(rhs-u)),col,w,d);
 const from=a===6?0:lhs;
 path(t=>{let z=from+t*(rhs-from);return [X(z),Y(fun(z))]},P,3.6,240);
 let eq=['y = x²','y = x²','y = x²','y = x²','y = x³ − 3x','y = |x|','s(t) = t²','y = x²'][a],cap='P = ('+f(u)+', '+f(fun(u))+')',legend=[[P,'Curve']];
 if(m!==null){ray(m,T,2.8);legend.push([T,'Tangent']);cap+=' · Slope '+f(m)}
 if(sec){
 if(h!==0){let b=u+h,q=(fun(b)-fun(u))/h;ray(q,R,2.5,'7 4');dot(X(b),Y(fun(b)),R);cap+=' · Secant slope '+f(q);legend.push([R,'Secant'])}
 else cap+=' · Secant undefined at h = 0';
 if(a===5)cap+=' · No derivative at 0'
 }
 if(a===3){if(!u)line(X(0),30,X(0),314,R,3);else ray(-1/m,R,2.5);legend.push([R,'Normal']);cap+=' · Normal '+(!u?'vertical':'slope '+f(-1/m))}
 if(a===7){line(X(1),Y(2*u-u*u),X(1),Y(1),R,5);dot(X(1),Y(1),R);legend.push([R,'Gap at x = 1']);cap+=' · Gap '+f((1-u)**2)}
 dot(X(u),Y(fun(u)),m===null?P:T);add('</g>');
 finish(eq,cap,legend,a===5?'Compare the two sides of zero.':a===3?'Equal axis scales · the tangent and normal meet at 90°.':a===6?'Time in seconds · position in metres':'Compare slopes numerically. The two axes have different scales.')
}
return investigation(`Secants|Slide one point|Two points|On y = x², P has input a and the second point has input a + h. The line through both points is a secant.
1,1|Keep a = 1. Adjust h so that the secant has slope 2.5.|@0.5,1|Divide the change in height by the change in input.|At h = 0.5 the slope is (2.25 − 1)/0.5 = 2.5.
-1,1|What is the secant slope at a = 1 and h = −1?|1|The other point is the origin.|The slope is (0 − 1)/(0 − 1) = 1. A negative step changes the signs of both differences.
0.5,1|Which formula works for any non-zero h?|2a~*2a + h~a + h|Expand (a + h)² and subtract a².|The numerator is 2ah + h². Divide by h to obtain 2a + h.
-1,0.5|When do two distinct points give a horizontal secant?|h = 0~h = a~*h = −2a with a ≠ 0|The two inputs must be opposites.|Solving a + h = −a gives h = −2a. The points must remain distinct.
0.5,1|At what input does a parallel tangent occur?|a~*a + h/2~a + h|The tangent slope at input t is 2t.|Solving 2t = 2a + h gives the midpoint of the two inputs.
#Limit|Approach without dividing by zero|A shrinking gap|At a fixed point on y = x², compare the slopes when h is just below and just above zero.
1,1.5|Keep a = 1.5. Set the smallest positive step available and compare the slopes.|@0.05,1.5|The smallest positive step is one tick to the right of zero.|At h = 0.05 the slope is 3.05. At −0.05 it is 2.95. Both approach 3.
0,1.5|What happens to the original quotient at exactly h = 0?|It equals 3~*It is undefined~It is zero|Check the denominator before cancelling.|The original expression becomes 0/0. Its limit is 3 even though its value there is undefined.
0.1,-1.5|At a = −1.5, what value does the slope approach?|-3|Use the formula 2a + h.|The error h approaches zero, leaving −3.
0.05,0|To keep the slope error strictly below 0.01, what is sufficient for non-zero h?|*abs(h) < 0.01~h < 0.01~h > 0|Use the absolute size of the error.|The error is h in signed units, so its magnitude must be less than 0.01.
0.25,1|Arrange the first-principles argument.|!Begin with the quotient for h ≠ 0;Expand its numerator to 2ah + h²;Cancel h to get 2a + h;Take the limit to obtain 2a|Simplify before taking the limit.|The derivative is 2a for every real a. No division by zero occurs.
#Tangent|Aim the line|Tangent family|The tangent at (a, a²) follows P. Its gradient is 2a.
0|Find the point whose tangent has gradient −3.|@-1.5|Solve 2a = −3.|At a = −1.5 the tangent descends three units for each unit to the right.
2|Find the vertical intercept of the tangent at a = 2.|-4|Use y − 4 = 4(x − 2).|The equation is y = 4x − 4.
1|Which is the general tangent equation?|y = ax + a²~y = 2ax + a²~*y = 2ax − a²|Use slope and the point of contact.|Expanding y − a² = 2a(x − a) gives y = 2ax − a².
1|How many distinct tangents pass through (0, −1)?|2|Set −a² = −1.|The two contact inputs are 1 and −1.
0|Can a tangent pass through (0, 2)?|Yes, at a = √2~*No, the intercept is non-positive~Yes, at a = 0|Consider the sign of −a².|A real square cannot be negative. Every tangent meets the vertical axis at or below zero.
#Normals|Turn through a right angle|Normal line|A normal is perpendicular to a tangent at the same point. Both axes have the same scale. Check the angle as the two lines move.
1|Move P until its normal is vertical.|@0|Look for a horizontal tangent.|At the origin the tangent is horizontal and the normal is x = 0.
1|What is the normal slope at a = 1?|-0.5|Take the negative reciprocal of 2.|The slope is −1/2. Multiplying the two slopes gives −1.
-0.5|If a = −0.5, which equation gives the normal?|*y = x + 0.75~y = −x + 0.75~y = x − 0.75|Pass a line of slope 1 through (−0.5, 0.25).|The intercept is 0.25 + 0.5 = 0.75.
0.5|Find the positive contact input giving normal slope −1.|0.5|Solve −1/(2a) = −1.|The tangent has slope 1 at a = 0.5.
1|How many normals pass through (0, 1.5)?|1~2~*3|For a ≠ 0 the normal intercept is a² + 1/2. Check a = 0 separately.|Inputs ±1 give two normals. The vertical normal through the origin gives a third.
#Cubic|Find the flat points|Stationary points|For y = x³ − 3x the slope is 3x² − 3. A stationary point has zero slope.
0|Find the stationary point with negative input.|@-1|Set x² = 1.|At (−1, 2) the tangent is horizontal.
1|What is the height at the positive stationary input?|-2|Evaluate f(1).|We get 1 − 3 = −2.
0|Where is the curve decreasing?|x > 1~*−1 < x < 1~x < −1|Find where 3x² − 3 is negative.|Between −1 and 1, x² is less than 1.
0|What is the slope at the inflection point x = 0?|-3|An inflection need not be stationary.|Substitute 0 into the derivative. The slope is −3.
1|The tangent at x = 1 meets the cubic again. Which other input works?|-2|Factor x³ − 3x + 2.|It equals (x − 1)²(x + 2). A tangent can cross the curve elsewhere.
#Corner|Test a sharp corner|One-sided slopes|The fixed point is (0, 0) on the absolute value graph y = abs(x). The second point has input h. Approach from both sides.
1|Set the negative step closest to zero.|@-0.05|Move one tick left of zero.|The quotient is 0.05/(−0.05) = −1.
0.25|What is the slope for every positive h?|1|For positive h, abs(h) = h.|Dividing h by h gives 1.
0|Does the derivative exist at zero?|It equals 0~It equals 1~*No, the two limits differ|Compare −1 with 1.|A two-sided limit must have one value. The curve is continuous but has no derivative at zero.
0.5|What is the slope between the points at inputs −0.5 and 0.5?|0|Both heights are equal.|The numerator is zero, so the symmetric secant is horizontal.
-0.5|What does the symmetric secant show?|A horizontal tangent exists~*Symmetric differences can hide a corner~Continuity fails|Compare the symmetric calculation with the one-sided slopes.|Symmetric differences are zero at every scale here, even though the derivative does not exist.
#Motion|Read speed from a curve|Position and time|A robot moves along a line with position s(t) = t² metres. The green slope gives its instantaneous velocity.
0|Choose the time when the robot moves at 5 metres per second.|@2.5|Use v = 2t.|At 2.5 seconds the velocity is 5 m/s.
2|What is the average velocity between 1 and 3 seconds in m/s?|4|Divide 9 − 1 by the elapsed time.|The change of 8 metres takes 2 seconds.
2|When does the instantaneous velocity equal this average, in seconds?|2|Solve 2t = 4.|At the midpoint the velocity is 4 m/s.
1|What is the acceleration in m/s²?|2|Differentiate v = 2t.|The velocity increases by 2 m/s each second.
2|At t = 2, use the tangent to predict s(2.1). What is the prediction in metres?|4.4|Add velocity times 0.1 to the current position.|The prediction is 4 + 4 × 0.1 = 4.4. The true position is 4.41.
#Bound|Measure a prediction error|Tangent inequality|The red gap at x = 1 is the difference between y = x² and its tangent drawn at a.
-1|Make the red gap vanish.|@1|Place the contact point at the test input.|The tangent agrees exactly at its point of contact.
0.5|What is the gap at x = 1 when a = 0.5?|0.25|Subtract 2a − a² from 1.|The difference is (1 − 0.5)² = 0.25.
1|What is the gap at an arbitrary x?|x² − a²~*(x − a)²~(x + a)²|Subtract the whole tangent expression.|The gap is x² − 2ax + a², a non-negative square.
1|For positive x, divide x² ≥ 2x − 1 by x. What is the best universal lower bound for x + 1/x?|2|Move the reciprocal to the left.|The inequality gives at least 2. Equality at x = 1 makes this bound sharp.
2|For positive x, find the minimum of x + 9/x.|6|Use the tangent at a = 3, beyond the slider.|From (x − 3)² ≥ 0 we get x² + 9 ≥ 6x. Divide by x. Equality holds at 3.`,
settings,render,`Reverse the secant|Does swapping endpoints change the slope?|Both numerator and denominator change sign, so their quotient is unchanged.
An exact error|What happens if you halve h?|For x² the absolute slope error is exactly abs(h), so it halves.
A moving intercept|Which intercepts produce just one tangent through (0, b)?|Only b = 0. Negative b gives two, positive b none.
Normal families|What is special about b = 1/2?|The equation a² + 1/2 = b gives no non-zero input. Only the vertical normal remains.
Parallel tangents|Where else is the gradient at 2 repeated?|At −2 since the derivative is even.
Smooth the corner|What happens to abs(x)²?|It equals x² and has derivative 0 at the origin.
A general interval|For t² when is the average velocity attained?|The mean slope between p and q is p + q. This equals twice their midpoint.
Generalise|Minimise x + c²/x for c positive and x positive.|Use (x − c)² ≥ 0. The minimum is 2c at x = c.`,'The normal construction uses equal scales. Other graphs use independent scales. The red secant disappears when its endpoints coincide.')
})());
// Interactive deck
if(typeof deck==="function")deck(41,`G Fit the secant of y = x² through inputs 0 and 2.|2;0;l|The rise is four over a run of two.
T The bars are secant slopes near x = 1. Select estimates within 0.1 of 2.|1.5,1.75,1.95,2.05,2.25;2,3;1|The two closest estimates lie on opposite sides of the limit.
P Plot the two tangent contacts where y = x² has slope of magnitude 4.|-2,4;2,4|The derivative is 2x, so the inputs are ±2.
R Set the upward direction of the normal to y = x² at the origin.|90;0;15|The tangent is horizontal. The normal is vertical.
X Construct the monic polynomial having the stationary inputs of x³ − 3x as roots.|-1;1|The derivative is 3(x² − 1).
E Which graph has left slope −1 and right slope 1 at the origin?|abs;square;line|The corner prevents a two-sided derivative.
F For s = t², start at t = 2. Find the speed two seconds later by first increasing time and then evaluating 2t.|2;8;+2;×2|At t = 4 the speed is 8.
O Explain why a tangent to x² never lies above it.|Find slope 2a at a;Write the tangent as 2ax − a²;Subtract it from x²;Recognise (x − a)² ≥ 0|Equality holds only at the point of contact.`,["A secant line", "A shrinking gap", "Two tangent contacts", "The normal", "Stationary inputs", "A sharp corner", "Velocity later", "A tangent bound"]);
