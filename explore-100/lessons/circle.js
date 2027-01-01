registerLesson(21,(()=>{
const angle=['Angle θ (°)',0,360,1],chapters=[
 ['Turn','Read a point as two ratios','Coordinates','Rotate',[angle]],
 ['Arc','Measure angles in radians','Arc length','Rotate',[angle,['Radius r',1,5,.5]]],
 ['Ratios','Construct the six ratios','Tangent lines','Rotate',[angle]],
 ['Waves','Unroll a rotation','Circle to wave','Trace',[angle]],
 ['Identity','Build an identity','Similar triangles','Rotate',[angle]],
 ['Rotate','Combine two rotations','Adding angles','Rotate',[angle,['Turn β (°)',-180,180,1]]],
 ['Signals','Combine two waves','Signal mixer','Trace',[angle,['Sine weight a',-5,5,1],['Cosine weight b',-5,5,1]]],
 ['Proof','Count solutions with a parameter','Challenge lab','Trace',[angle]]
];
const tasks=[
[
Q([35],'Catch the moving point','A point P moves anticlockwise around a circle of radius 1. Its horizontal coordinate is cos θ and its vertical coordinate is sin θ. Drag P or use the angle slider.','Place P in the upper left quarter at a height of exactly ½.','lab',([t])=>t===150,'Try 30°. Then reflect P across the vertical axis.','Both 30° and 150° give a height of ½. Only 150° has a negative horizontal coordinate. Its exact point is (−√3/2, 1/2).'),
Q([40],'A reflection, not a rotation','Start at 40°. Imagine folding the diagram along its horizontal axis so that P lands below the axis.','Which positive angle less than 360° gives the reflected point?','num',320,'The reflected point has the same cosine and the opposite sine.','Measure 40° clockwise, or 360° − 40° anticlockwise. Both lead to the same point at 320°.'),
Q([225],'Read the diagonal','At 225° the radius points downwards and to the left. Both coordinates have the same magnitude.','Which pair gives the exact coordinates?',['(−1/2, −1/2)','(−√2/2, −√2/2)','(√2/2, −√2/2)'],1,'If both coordinates are u, use 2u² = 1.','Each coordinate has magnitude 1/√2. Both signs are negative, so P = (−√2/2, −√2/2).'),
Q([60],'Keep the horizontal coordinate','You are at 60°. Find another position with the same cosine but a negative sine.','Set the angle to this new position.','lab',([t])=>t===300,'Reflect across the horizontal axis.','The second angle is 360° − 60° = 300°. Cosine is unchanged by a reflection across the horizontal axis.'),
Q([30],'Count every visit','Imagine continuing past a full turn. We want every angle from 0° to 720°, including both ends, for which sin θ = 1/2.','How many different angles work?','num',4,'Find the solutions for one revolution first.','The first revolution gives 30° and 150°. Adding 360° gives 390° and 510°. Neither endpoint has height 1/2.')
],[
Q([45,2],'Walk along the rim','The highlighted arc begins on the positive horizontal axis. Here the radius can change. Compare the arc length s with the radius r.','Set r = 3 and make the arc length exactly π units.','lab',([t,r])=>r===3&&t===60,'A complete circumference is 6π. What fraction of a turn is π?','One sixth of a turn is 60°. In radians this is π/3, so s = 3 × π/3 = π.'),
Q([120,1],'Why use radians?','Keep θ at 120° and change the radius. Compare the length of the arc with the distance from the centre to the rim.','Which quantity stays constant when only the radius changes?',['s − r','sr','s/r'],2,'Doubling the radius also doubles the arc length.','The ratio s/r is the angle measured in radians. At 120° it is 2π/3 for every positive radius.'),
Q([210,2],'Reverse the conversion','A wheel turns through 7π/6 radians. The line you see marks its final direction.','How many degrees did the wheel turn?','num',210,'Replace π radians by 180°.','The angle in degrees is 7 × 180/6 = 210°.'),
Q([90,4],'From arc to sector','A sector has radius 4 and arc length 2π. It forms the same fraction of a disc as its arc forms of the circumference.','What is its area in square units?',['4π','8π','2π'],0,'The circumference is 8π. The complete disc has area 16π.','A quarter of 16π is 4π. Equivalently the sector area is rs/2 = 4 × 2π/2.'),
Q([90,2],'A claim about equal arcs','Two circles have radii 2 and 5. Each carries an arc of length π. A student claims that equal arcs must give equal angles.','What is the difference between the two central angles, in degrees? Enter a positive number.','num',54,'Calculate π/2 and π/5 radians separately.','The smaller circle turns through 90° and the larger through 36°. The difference is 54°. Equal arc lengths determine equal angles only if the radii agree.')
],[
Q([32],'Find the tangent','Extend the line OP in both directions. It meets the vertical line x = 1 at T. The signed height of T is tan θ. Use the ratio buttons to highlight different segments.','Find an angle in the second quadrant where T has height −1.','lab',([t])=>t===135,'In quadrant II, x is negative and y is positive. Look for equal magnitudes.','At 135° we have y = −x. The slope y/x is −1. The intersection T = (1, −1) lies on the extension opposite P.'),
Q([89],'What happens at 90°?','Compare 89°, 90° and 91°. Watch tan θ and sec θ. A point outside the panel can still have a finite coordinate.','Why do both ratios become undefined exactly at 90°?',['The sine is zero.','The cosine is zero.','A ratio cannot exceed 1.'],1,'Write tan θ as sin θ / cos θ and sec θ as 1 / cos θ.','At 90° the line OP is parallel to x = 1. There is no intersection. Both formulae would require division by zero.'),
Q([180],'A second tangent line','Select cot. The line OP meets y = 1 at U when sin θ is non-zero. Its horizontal coordinate is cot θ.','At 180°, which ratios are undefined?',['tan and sec','sin and cos','cot and csc'],2,'Both cot and csc have sin θ in the denominator.','At 180° the sine is zero. The horizontal line OP never reaches y = 1. Meanwhile tan θ = 0 and sec θ = −1.'),
Q([60],'A signed distance','The length OT equals the magnitude of sec θ. The sign tells us whether T is on the ray OP or on the opposite ray.','Place P above the horizontal axis with sec θ = −2.','lab',([t])=>t===120,'The reciprocal of −2 is −1/2. Find that cosine in the upper half.','At 120° the cosine is −1/2. The length OT is 2, but T lies opposite P, so the signed value is −2.'),
Q([217],'Recover the missing ratio','In quadrant III, suppose tan θ = 3/4. Use a right triangle with horizontal and vertical displacements −4 and −3. The slider uses whole degrees, so its angle is an approximation. Use the given triangle for an exact answer.','What is csc θ?',['−5/3','5/3','−5/4'],0,'Normalise the displacements by their length, 5.','The unit point is (−4/5, −3/5). Taking the reciprocal of the vertical coordinate gives −5/3.')
],[
Q([15],'Unroll a circle','Press Trace and follow the moving point on the graph. The horizontal graph axis records the angle. The vertical axis records the chosen ratio.','Select sin. Find the first angle after 0° at which the height reaches its minimum.','lab',([t])=>t===270,'Look for the lowest point of the circle.','The minimum height is −1 at 270° or 3π/2 radians. It repeats every 360°.'),
Q([0],'Two waves, one motion','Compare sin and cos using the buttons. Cosine begins at 1 while sine begins at 0 and rises.','Which equation holds for every angle?',['cos θ = sin(θ − 90°)','cos θ = sin(θ + 90°)','cos θ = −sin θ'],1,'Test each statement at 0° first.','Advancing a point by 90° changes (x, y) to (−y, x). The new sine is the old cosine.'),
Q([35],'A shorter period','Select tan and compare 35° with 215°. Both coordinates change sign, so their quotient stays the same.','What is the smallest positive period of tangent in degrees?','num',180,'The two points lie at opposite ends of one diameter.','A half-turn gives the same slope. No smaller positive turn returns the horizontal line at 0° to the same slope.'),
Q([90],'A gap in the graph','Compare the tangent values just before and just after 90°. The dotted vertical line marks an asymptote.','What happens as the angle increases through 90°?',['The tangent passes through zero.','The tangent is positive on both sides.','It grows without bound on the left and is large and negative on the right.'],2,'The sine stays positive while the cosine changes sign.','As θ approaches 90° from the left, tan θ tends to positive infinity. From the right it tends to negative infinity. The two branches never join.'),
Q([0],'Speed up the turn','Imagine a motor turning twice as fast. The new signal is sin(2θ). As θ runs from 0° to 360° inclusive, the point makes two revolutions.','How many distinct θ values give a zero signal?','num',5,'Count both endpoints. The argument 2θ must be a multiple of 180°.','The values are 0°, 90°, 180°, 270° and 360°. Two complete periods have five zeros when both endpoints are included.')
],
[
Q([20],'Two squares share a radius','The point P lies on the unit circle. The squared horizontal and vertical distances add to 1.','In the first quadrant, make sin² θ exactly three times cos² θ.','lab',([t])=>t===60,'If one part is three times the other, the smaller part is 1/4.','Here cos² θ = 1/4 and sin² θ = 3/4. The positive coordinates give θ = 60°.'),
Q([135],'Recover a sign','Suppose cos θ = −3/5 and θ is in quadrant II. The identity sin² θ + cos² θ = 1 determines a square.','What is the sine?',['−4/5','4/5','16/25'],1,'The point is above the horizontal axis.','We obtain sin² θ = 16/25. Only the positive square root fits the quadrant.'),
Q([45],'Change the triangle','The smaller triangle has hypotenuse 1. The triangle ending at T has horizontal side 1. Divide the circle identity by cos² θ wherever it is non-zero.','What identity results?',['1 + cot² θ = csc² θ','sin² θ + 1 = sec² θ','1 + tan² θ = sec² θ'],2,'Divide all three terms by the same quantity.','The ratios are sin² θ/cos² θ = tan² θ, cos² θ/cos² θ = 1 and 1/cos² θ = sec² θ.'),
Q([90],'Protect the domain','A classmate says that cos θ × sec θ = 1 for every real angle. Inspect θ = 90°.','Which correction is precise?',['Require cos θ ≠ 0.','Require sin θ ≠ 0.','Replace the right side with 0 at 90°.'],0,'A reciprocal must exist before multiplication.','At 90° the secant is undefined. The product has no value there, even though it simplifies to 1 elsewhere.'),
Q([35],'Can the sum reach 2?','For a unit point (x, y), consider the sum x + y. Organise an argument that finds its greatest possible value.','Put the proof in order.','order',['Start with (x − y)² ≥ 0.','Expand and substitute x² + y² = 1 to get 2xy ≤ 1.','Then (x + y)² = 1 + 2xy ≤ 2, so x + y ≤ √2.','At 45° both coordinates equal 1/√2, so the bound is attained.'],'First bound the product. Show that equality can actually occur at the end.','The maximum is √2. The coordinates cannot both reach 1 at the same time.')
],[
Q([40,20],'Rotate twice','The purple radius gives the starting direction θ. The green point Q is the result of a further turn β. A negative turn is clockwise.','Keep θ = 40°. Rotate from P to the positive vertical axis using the shortest turn.','lab',([t,b])=>t===40&&b===50,'The final direction should be 90°.','The required turn is 90° − 40° = 50°. The new point is (0, 1).'),
Q([30,90],'A quarter-turn rule','A positive quarter-turn takes the horizontal unit vector to the vertical unit vector. It takes the vertical unit vector to the negative horizontal direction.','What happens to a general point (x, y)?',['(y, x)','(−y, x)','(y, −x)'],1,'Test the image of (1, 0), then (0, 1).','The horizontal contribution becomes (0, x). The vertical contribution becomes (−y, 0). Adding gives (−y, x).'),
Q([30,45],'Follow the horizontal part','Rotate the vector (cos θ, sin θ) by β. Its original horizontal component contributes cos θ cos β horizontally. The original vertical component contributes −sin θ sin β.','Which expression equals cos(θ + β)?',['cos θ cos β + sin θ sin β','cos θ + cos β','cos θ cos β − sin θ sin β'],2,'Add the two signed horizontal contributions.','The horizontal coordinate after rotation is cos θ cos β − sin θ sin β. This is the cosine addition formula.'),
Q([45,30],'An exact value between marks','The angle 75° can be written as 45° + 30°. Use exact values instead of the rounded coordinates.','Which expression equals cos 75°?',['(√6 − √2)/4','(√6 + √2)/4','√3/4'],0,'Evaluate cos 45° cos 30° − sin 45° sin 30°.','The two products are √6/4 and √2/4. Their difference agrees with the small positive horizontal coordinate.'),
Q([115,-40],'Undo a rotation','After a turn of −40°, Q points in the direction 75°. Now rotate Q by another 160°.','What is the final direction in degrees, between 0° and 360°?','num',235,'The 75° direction already includes the clockwise turn.','The final angle is 75° + 160° = 235°. Alternatively combine the two turns to get 115° + 120°.')
],[
Q([20,1,1],'Mix two signals','The output is a sin θ + b cos θ. The two faint curves are the inputs. Their sum gives the highlighted curve.','Set a = 3 and b = 4. Find the first angle from 0° to 360° where the output equals 4.','lab',([t,a,b])=>a===3&&b===4&&t===0,'Check the starting point before trying a full turn.','At 0°, the sine contributes 0 and the cosine contributes 4. This is the first point of the interval.'),
Q([37,3,4],'Can the output reach 7?','The vector (sin θ, cos θ) has length 1. Its dot product with (3, 4) gives the output. A dot product cannot exceed the product of the lengths.','What is the exact maximum over all real angles?','num',5,'Find the length of (3, 4). The unit vector can point in that direction.','The length is √(9 + 16) = 5. Equality holds for sin θ = 3/5 and cos θ = 4/5. The angle is about 36.87°, between slider positions.'),
Q([45,1,1],'Find a phase shift','Rewrite sin θ + cos θ as R sin(θ + φ) with R positive. Compare the coefficients after expanding.','Which pair works?',['R = 2, φ = 45°','R = √2, φ = 45°','R = √2, φ = −45°'],1,'Both R cos φ and R sin φ must equal 1.','Squaring and adding gives R² = 2. Both coefficients are positive and equal, so φ = 45° works.'),
Q([75,2,-2],'Make the signals cancel','Keep a = 2 and b = −2. Watch where the sum crosses the horizontal axis.','Choose the first positive angle where the sum is zero.','lab',([t,a,b])=>a===2&&b===-2&&t===45,'At a zero, sin θ and cos θ must be equal.','The first crossing is 45°. Another occurs at 225° because both inputs reverse sign after a half-turn.'),
Q([0,-4,3],'Find the average energy','Square the signal −4 sin θ + 3 cos θ. Over one complete turn the averages of sin² θ and cos² θ are both 1/2. The average of sin θ cos θ is zero.','What is the average of the squared signal?','num',12.5,'Expand the square, then average each term separately.','The average is 16/2 − 24 × 0 + 9/2 = 25/2 = 12.5. This is half the square of the amplitude.')
],[
Q([15],'Double the angle','The moving point follows θ. The graph compares sin(2θ) with cos θ. Look for the first crossing in the open first quadrant.','Set θ to that crossing.','lab',([t])=>t===30,'Use sin(2θ) = 2 sin θ cos θ. In this quadrant the cosine is positive.','Cancelling the positive cosine gives sin θ = 1/2. In the first quadrant this occurs at 30°.'),
Q([90],'Find a lost solution','Someone divides sin(2θ) = cos θ by cos θ to get 2 sin θ = 1. The graph shows a crossing at 90°.','What went wrong?',['The double-angle identity fails at 90°.','Dividing by zero discarded a valid case.','The graph cannot show an exact solution.'],1,'Substitute 90° into the original equation first.','Both sides of the original equation are zero at 90°. Cancellation is only valid when the cosine is non-zero.'),
Q([150],'Count all intersections','Solve sin(2θ) = cos θ for 0° ≤ θ < 360°. Use a product equal to zero to keep every possible case.','How many distinct solutions are there?','num',4,'Factor as cos θ(2 sin θ − 1) = 0.','The cosine factor gives 90° and 270°. The other factor gives 30° and 150°. These four angles are distinct.'),
Q([30],'Move the threshold','Generalise the equation to sin(2θ) = λ cos θ, where λ is real. The graph beside the circle shows the new right side.','Set λ to the positive value at which the two solutions from sin θ = λ/2 merge.','lab',([t,l])=>l===2,'A sine value cannot exceed 1. At the upper limit there is just one point at the top.','At λ = 2 the sine factor requires sin θ = 1. The solution 90° already occurs from cos θ = 0, so only 90° and 270° remain.'),
Q([90],'Prove the complete count','Over one turn, 0° ≤ θ < 360°, classify the number of solutions for all real λ. Change the threshold to test your prediction.','Which classification is correct?',['Four if |λ| < 2, otherwise two.','Four if |λ| ≤ 2, otherwise two.','Two if |λ| < 2, otherwise none.'],0,'Check the overlap of the factors at λ = ±2.','There are always two cosine zeros. For |λ| < 2, the line y = λ/2 meets the circle twice away from those zeros. At equality it reaches one of them, and outside this interval there are no additional points.')
]];
for(let z=3;z<=4;z++)tasks[7][z].v.push(1);
const deeper=[
['Count repeated turns','How many solutions does cos θ = 1 have on [0°, 360n°] for positive integer n?','There are n + 1, including both endpoints.'],
['An arc and its chord','For a minor arc of angle t radians, derive the chord length.','Bisect the central triangle. Each half-chord is r sin(t/2), so the chord has length 2r sin(t/2). Here the sine uses radians.'],
['A reciprocal puzzle','Can tan θ + cot θ equal 1?','No. With u = tan θ ≠ 0 this requires u² − u + 1 = 0. The discriminant is −3.'],
['A shorter cycle','Why does sin² θ have period 180°?','A half-turn reverses the sign. Squaring removes it. Its zeros are 180° apart, so no smaller positive period works.'],
['A weighted bound','Find the maximum of 5x − 12y on the unit circle.','The identity 169(x² + y²) − (5x − 12y)² = (12x + 5y)² gives 13, attained at (5/13, −12/13).'],
['Double the turn','Prove cos 2θ = 1 − 2 sin² θ.','Set β = θ in the addition formula and replace cos² θ by 1 − sin² θ.'],
['A silent signal','When can the output vanish at every angle?','At 0° the output is b and at 90° it is a. Both must be zero, which is also sufficient.'],
['A product at the crossings','For |λ| < 2, multiply the cosines of the two extra solutions.','Their horizontal coordinates are opposite, with magnitude √(1 − λ²/4). The product is λ²/4 − 1.']
];
const rad=Math.PI/180, names=['sin','cos','tan','cot','sec','csc'], clean=x=>Math.abs(x)<1e-12?0:x;
function ratios(t){let x=clean(Math.cos(t*rad)),y=clean(Math.sin(t*rad));return [y,x,x?y/x:null,y?x/y:null,x?1/x:null,y?1/y:null]}
function num(x){return x===null?'undefined':fmt(+x.toFixed(4))}
function pi(t,d=180){let a=Math.abs(t),b=d;while(b){let r=a%b;a=b;b=r}return !t?'0':(t<0?'−':'')+(Math.abs(t/a)===1?'':Math.abs(t/a))+'π'+(d===a?'':'/'+d/a)}
let mode=0,last='',drag=false,cacheKey='',waveStatic='';
const C='var(--p)',G='var(--t)',R='var(--red)',A='var(--axis)',I='var(--ink)',grid='var(--grid)';
const line=(x,y,u,w,c=A,d='',width=1.5)=>'<path d="M'+x+' '+y+'L'+u+' '+w+'" stroke="'+c+'" stroke-width="'+width+'" stroke-dasharray="'+d+'" fill="none"/>',
dot=(x,y,c,r=5)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" stroke="var(--paper)" stroke-width="2"/>',
text=(x,y,t,c=I,size=15)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" style="font-size:'+size+'px;fill:'+c+';font-weight:600;paint-order:stroke;stroke:var(--paper);stroke-width:3">'+t+'</text>';
function graph(a,t,b,c,j){
 const k=[a,b,c,mode,j].join('/'),L=324,W=286,M=166,scale=a===6?15:a===7?41:mode===2?35:84;
 const X=u=>L+W*u/360,Y=h=>M-scale*h;
 let funcs=a===6?[u=>b*Math.sin(u*rad),u=>c*Math.cos(u*rad),u=>b*Math.sin(u*rad)+c*Math.cos(u*rad)]:a===7?[u=>Math.sin(2*u*rad),u=>b*Math.cos(u*rad)]:[u=>ratios(a===3&&j===4?2*u:u)[mode]];
 let colors=a===6?[G,R,C]:[C,G];
 if(cacheKey!==k){
 let z='<defs><clipPath id="waveClip"><rect x="324" y="48" width="286" height="236"/></clipPath></defs>';
 for(let u of [0,90,180,270,360])z+=line(X(u),48,X(u),284,mode===2&&a===3&&u%180===90?R:grid,'4 3')+text(X(u),304,u+'°',A,14);
 for(let u of a===6?[-5,0,5]:[-1,0,1])z+=line(L,Y(u),610,Y(u),u?grid:A)+text(L-13,Y(u)+5,fmt(u),A,14);
 funcs.forEach((fn,n)=>{let s='',broken=true;
 for(let x=0;x<=360;x++){let h=fn(x);if(h===null){broken=true;continue}s+=(broken?'M':'L')+X(x).toFixed(2)+' '+Y(h).toFixed(2);broken=false}
 z+='<path clip-path="url(#waveClip)" d="'+s+'" stroke="'+colors[n]+'" fill="none" stroke-width="'+(a===6&&n<2?1.8:3)+'" opacity="'+(a===6&&n<2?.65:1)+'"/>'});
 waveStatic=z;cacheKey=k
 }
 let z=waveStatic+line(X(t),48,X(t),284,A,'3 4');
 funcs.forEach((fn,n)=>{let y=fn(t);if(y!==null&&Math.abs(y*scale)<=118)z+=dot(X(t),Y(y),colors[n],5)});
 return z
}
function renderScene(a,j,vals){
 const [t,second,third]=vals,b=second??1,c=third??1,key=a+'-'+j,paired=[3,6,7].includes(a),tans=a===2||a===4;
 if(last!==key||$('legend').dataset.key===''){last=key;mode=a===3?[0,1,2,2,0][j]:a===2?[2,4,3,4,5][j]:a===4?2:0;cacheKey=''}
 const w=paired?640:460,H=334,ox=paired?145:230,oy=166,r=a===1?27*b:tans?83:paired?111:126;
 const X=x=>ox+r*x,Y=y=>oy-r*y,values=ratios(a===3&&j===4?2*t:t),[y,x,m,n,sec,csc]=values;
 const arc=(s,u,rr,col,width)=>{if(!u)return '';let d='';for(let z=0;z<=48;z++){let v=(s+u*z/48)*rad;d+=(z?'L':'M')+(ox+rr*Math.cos(v)).toFixed(2)+' '+(oy-rr*Math.sin(v)).toFixed(2)}return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+width+'" stroke-linecap="round"/>'};
 let z='<defs><clipPath id="rim"><rect width="'+w+'" height="'+H+'"/></clipPath></defs><g clip-path="url(#rim)">';
 z+=line(ox-(paired?135:202),oy,ox+(paired?135:202),oy)+line(ox,13,ox,319);
 z+='<circle cx="'+ox+'" cy="'+oy+'" r="'+r+'" fill="'+C+'" fill-opacity=".035" stroke="'+A+'" stroke-width="1.8"/>';
 for(let u=0;u<360;u+=15){let h=u*rad,p=Math.cos(h),q=Math.sin(h);z+=line(X(p),Y(q),X(p)+p*(u%45?4:8),Y(q)-q*(u%45?4:8),A)}
 if(!tans)z+=text(ox,18,'90°',A,14)+text(ox,328,'270°',A,14)+text(ox-r-16,oy+21,'180°',A,14)+text(ox+r+10,oy+21,'0°',A,14);
 z+=arc(0,a===3&&j===4?2*t:t,a===1?r:26,a===1?G:C,a===1?6:3);
 z+=line(ox,oy,X(x),oy,G,'',mode===1&&a===2?8:4)+line(X(x),oy,X(x),Y(y),R,'',mode===0&&a===2?8:4)+line(ox,oy,X(x),Y(y),C,'',3);
 let cap='P = ('+num(x)+', '+num(y)+')',eq=fmt(t)+'° = '+pi(t)+' rad';
 if(a===1){eq='s = rθ = '+pi(t*b*2,360);cap='Radius '+b+' · θ = '+pi(t)+' radians · Arc length ≈ '+num(b*t*rad)}
 if(tans){
 z+=line(X(1),3,X(1),330,G,'5 4')+line(3,Y(1),457,Y(1),R,'5 4')+line(X(-4*x),Y(-4*y),X(4*x),Y(4*y),C,'4 4')+text(X(1)+30,315,'x = 1',G)+text(38,Y(1)-9,'y = 1',R);
 let vertical=mode===2||mode===4||a===4,recip=mode>=4,d=vertical?m:n,xx=vertical?1:d,yy=vertical?d:1,visible=d!==null&&Math.abs(d)<(vertical?1.93:2.72);
 if(mode>=2&&d!==null){
 z+=line(recip?ox:X(vertical?1:0),recip?oy:Y(vertical?0:1),X(xx),Y(yy),vertical?G:R,'',4);
 if(visible)z+=dot(X(xx),Y(yy),vertical?G:R,6)+text(X(xx)+((xx>2)?-14:15),Y(yy)+(yy>1.6?19:-10),vertical?'T':'U')
 }
 cap=names[mode]+' θ = '+num(values[mode])+(mode>=2?(d===null?' · No intersection':visible?' · '+(vertical?'T = (1, '+num(d)+')':'U = ('+num(d)+', 1)'):' · Intersection outside the view'):' · '+(mode?'horizontal':'vertical')+' coordinate');
 if(a===4){eq='sin² θ + cos² θ = 1';cap=num(y*y)+' + '+num(x*x)+' ≈ 1 · '+(m===null?'tan θ is undefined':'1 + tan² θ ≈ '+num(1+m*m))}
 }
 if(a===5){let [qy,qx]=ratios(t+b);z+=arc(t,b,50,G,4)+line(ox,oy,X(qx),Y(qy),G,'',3)+dot(X(qx),Y(qy),G,7)+text(X(qx)-12,Y(qy)+19,'Q',G);eq=fmt(t)+'° '+(b<0?'− ':'+ ')+Math.abs(b)+'° = '+fmt(t+b)+'°';cap='Q = ('+num(qx)+', '+num(qy)+') · β = '+fmt(b)+'°'}
 if(paired){
 z+=graph(a,t,b,c,j);
 if(a===3&&j===4){eq='sin(2θ) = '+num(ratios(2*t)[0]);cap='Input θ = '+t+'° · Point angle 2θ = '+2*t+'°'}else if(a===3){eq=names[mode]+' '+fmt(t)+'° = '+num(values[mode]);cap='θ = '+pi(t)+' radians · '+(mode===2?'Dashed red lines mark undefined angles.':'One revolution gives one complete wave.')}
 if(a===6){eq=fmt(b)+' sin θ '+(c<0?'− ':'+ ')+Math.abs(c)+' cos θ';cap='Output ≈ '+num(b*y+c*x)+' · Amplitude ≈ '+num(Math.hypot(b,c))}
 if(a===7){eq='sin(2θ) = '+(b===0?'0':(b===1?'':b===-1?'−':fmt(b))+' cos θ');cap='Left side ≈ '+num(Math.sin(2*t*rad))+' · Right side ≈ '+num(b*x)}
 }
 z+=dot(ox,oy,I,3)+dot(X(x),Y(y),C,8)+text(X(x)+(x>.75?-15:14),Y(y)+(y<-.6? -13: -10),'P',C)+'</g>';
 const plot=$('plot');plot.style.touchAction='none';plot.style.cursor='grab';plot.innerHTML='<svg role="img" aria-label="'+cap+'" viewBox="0 0 '+w+' '+H+'">'+z+'</svg>';
 $('eq').textContent=eq;$('caption').textContent=cap;
 $('probe').textContent='Drag the circle or use ← → for 1°. Hold Shift for 15°.';
 function move(e){let box=plot.querySelector('svg').getBoundingClientRect(),dx=(e.clientX-box.left)*w/box.width-ox,dy=oy-(e.clientY-box.top)*H/box.height;if(Math.hypot(dx,dy)<5)return;let u=Math.round(Math.atan2(dy,dx)/rad);if(u<0)u+=360;if(a===3&&j===4){u=Math.round(u/2);u=[u,u+180].sort((x,y)=>Math.abs(x-v[0])-Math.abs(y-v[0]))[0]}change(0,u)}
 plot.onpointerdown=e=>{if(paired&&(e.clientX-plot.getBoundingClientRect().left)*w/plot.getBoundingClientRect().width>290)return;drag=true;plot.setPointerCapture(e.pointerId);move(e)};
 plot.onpointermove=e=>{if(drag)move(e)};plot.onlostpointercapture=plot.onpointercancel=plot.onpointerup=()=>{drag=false};
 plot.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();change(0,Math.max(0,Math.min(360,v[0]+(e.shiftKey?15:1)*(e.key==='ArrowLeft'?-1:1))))}};
 let legend=$('legend');
 if(!$('snapAngles')&&$('controls').insertAdjacentHTML){
 $('controls').insertAdjacentHTML('beforeend','<div class="snap" id="snapAngles">'+[0,30,45,60,90,180,270,360].map(d=>'<button onclick="change(0,'+d+')">'+d+'°</button>').join('')+'</div>')
 }
 let switchable=a===2||(a===3&&j!==4);
 const items=a===3?3:6;
 if(legend.dataset.key!==key||!legend.firstChild){
 legend.dataset.key=key;
 legend.innerHTML=a===3&&j===4?'Circle angle 2θ · horizontal graph axis θ':switchable?names.slice(0,items).map((name,k)=>'<button type="button" class="ratio" data-ratio="'+k+'">'+name+'<span></span></button>').join(''):a===6?'Green · sine term &nbsp; Red · cosine term &nbsp; Purple · sum':a===7?'Purple · sin(2θ) &nbsp; Green · right side':a===5?'Purple · initial P &nbsp; Green · final Q':a===1?'Green · arc from 0°':'Green · horizontal &nbsp; Red · vertical';
 legend.querySelectorAll('button').forEach((btn,k)=>btn.onclick=()=>{cancel();mode=k;draw()})
 }
 if(switchable)legend.querySelectorAll('button').forEach((btn,k)=>{btn.setAttribute('aria-pressed',String(mode===k));btn.querySelector('span').textContent=num(values[k])})
}
function playModel(i,vals){
 let prev=-1;
 return {duration:10500,frame(t){let deg=Math.round(t*360);if(deg===prev)return;prev=deg;v[0]=deg;draw()},finish(){v[0]=360;draw()}}
}
function feedbackFor(code,answer,u,i,j,hint){
 if(code==='0-0'&&u[0]===30)return 'The height is correct. Reflect your point across the vertical axis to make the cosine negative.';
 if(code==='2-0'&&u[0]===315)return 'The slope is right. Move half a turn so P is in the second quadrant.';
 if(code==='3-4'&&answer===4)return 'Did you count the starting point as well as the end of both revolutions?';
 if(code==='6-3'&&u[0]===225)return 'This is a crossing. Look for an earlier one exactly half a turn away.';
 if(code==='7-2'&&answer===2)return 'Check both factors. Each supplies two different angles.';
 return hint
}
return {controlList:(i,j)=>i===7&&j>=3?[angle,["Threshold λ",-3,3,.25]]:chapters[i][4],chapters,tasks,deeper,renderScene,playModel,feedbackFor,ratios,notes:'The angle controls use degrees. Values are rounded to four decimal places. At a zero denominator the corresponding ratio is undefined. The animation sweeps from 0° to 360°.'}
})());
// Interactive deck
if(typeof deck==="function")deck(21,`R Reach the unit-circle point with cosine −√3/2 and positive sine.|150;0;15|The reference angle is 30° in quadrant II.
D On a radius-3 circle, choose a central angle giving arc length π.|3;60|θ = π/3 radians, which is 60°.
M Connect each expression evaluated at 90° to its value.|sin θ:1;cos θ:0;tan θ:undefined|The tangent denominator vanishes.
W Build a period-8 sine wave with amplitude 3 whose first upward zero is at t = 2.|3;2;8|Delay the positive sine by two units.
P Mark all four integer-coordinate points on the unit circle.|1,0;0,1;-1,0;0,-1|Only one squared coordinate can be 1.
V Add the displacement needed to rotate (2, 1) anticlockwise by 90°. The target is the change, not the final point.|-3,1;-3,0;0,1;2,-1|The endpoint is (−1, 2), giving displacement (−3, 1).
B Combine squared coefficients of 3 sin θ + 4 cos θ to find its squared amplitude.|25;9;16;3;4|R² = 9 + 16 = 25.
I Select the integer levels λ for which sin θ = λ has exactly two solutions in one half-open revolution.|-2,-1,0,1,2;2|Only zero is strictly inside the range.`,["Locate the angle", "Radians and arc length", "At a vertical tangent", "Unroll a wave", "The unit equation", "A quarter-turn", "Combine signals", "Count the crossings"]);
