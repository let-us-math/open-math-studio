workshop(11,'Intersections occur where the difference of two outputs is zero.',(i,{graph,alt})=>{
let a=i-4,m=2*a,t=-a*a,F=x=>x*x,eq=`y = ${m}x + c`;
return [`Slope ${m}`,`Compare y = x² with ${eq}.`,['Intercept c',t-4,t+12],t,`Make the line of slope ${m} tangent to y = x².`,'Set the discriminant of the difference to zero.',`The difference is (x${sign(-a)})² − ${a*a} − c. Thus c = ${t}.`,c=>graph(eq,[a-4,a+4,-24,64],[F,x=>m*x+c],c<t?[]:[-1,1].map(z=>[a+z*Math.sqrt(c-t),F(a+z*Math.sqrt(c-t))]),`c = ${c}   ·   ${c<t?0:c===t?1:2} intersections`,['Parabola','Line','Meeting points']),[
[`Find the contact input for the tangent of slope ${m}.`,a,'Locate the midpoint of the roots.',`The repeated root is ${m}/2 = ${a}.`],
[`How many intersections occur for slope ${m} and c = ${t-1}?`,alt('None','One','Two'),'Move the tangent down by one.',`The difference becomes (x${sign(-a)})² + 1, always positive.`],
[`At slope ${m} and c = ${t+4}, what is the left intersection input?`,a-2,'The squared distance from contact is 4.',`The two inputs are ${a} ± 2. Take the smaller one.`],
[`At slope ${m}, which c produces intersection inputs 6 units apart?`,t+9,'Move 3 units each way from the midpoint.',`Set c − (${t}) = 3². This gives c = ${t+9}.`]]]},
`What is the slope of a chord through inputs u and v?|Factor (v² − u²)/(v − u) to obtain u + v.
How does a tangent arise from a shrinking chord?|As v approaches u, the chord slope u + v approaches 2u.
Which point on the parabola has a tangent through the origin?|Only the origin. A tangent at u has intercept −u².
If the line lies below the curve, where is the vertical gap smallest?|At x = −1, where the squared term vanishes.
Can a horizontal line meet a parabola twice?|Yes. At any positive height c the inputs are ±√c.
How many tangents pass through (0, −1)?|Two. Their contact inputs satisfy u² = 1 and their slopes are ±2.
Can two different parallel lines both be tangent to this curve?|No. Each fixed slope determines one contact input and hence one intercept.
What is the locus of chord midpoints for parallel chords of slope 6?|Every such midpoint has x = 3 and y above 9. Each of these heights occurs.`,["Prove that every nonzero-length chord of y = x² with slope 6 has midpoint above (3, 9).", "!Let its distinct endpoint inputs be u and v.;Factor the difference quotient to obtain u + v = 6.;Write the inputs as 3 ± d for nonzero d.;Average the two heights to obtain 9 + d², strictly above 9.", "Use the chord slope to determine the mean input.", "Every midpoint lies on x = 3 and the positive excess height is the square of the half-width."]);
// Interactive deck
if(typeof deck==="function")deck(11,`G Fit the line of slope −4 tangent to y = x².|-4;-4;l|The contact point (−2, 4) gives intercept −4.
I For which c does y = −6x + c intersect y = x² twice?|-12,-11,-10,-9,-8,-7,-6;4,5,6|The difference has minimum −9 − c. It must be negative.
P Plot all intersections of y = x² and y = −4x − 4.|-2,4|The equation reduces to (x + 2)² = 0.
X Build the monic difference x² − (−2x + 3) by its roots.|-3;1|The roots straddle the midpoint −1.
T Heights of y = x² are sampled from −3 to 3. Mark contacts with y = 4.|9,4,1,0,1,4,9;1,5;-3|Both −2 and 2 have square 4.
M Match the slope of a tangent to x² to its intercept.|0:0;2:−1;4:−4;6:−9|For slope m, the intercept is −m²/4.
C Which lines pass through (2, 4)?|*y = 4x − 4;*y = 2x;*y = 4;y = x + 1;y = 4x|Substitute x = 2 and require y = 4.
O Why do all chords of slope 6 on x² have midpoints above (3, 9)?|Divide the difference of squares by the input gap;Get u + v = 6;Set u and v to 3 ± d;Average the heights to get 9 + d²|Distinct endpoints mean d is nonzero.`,["A tangent line", "A changing intercept", "Contact coordinates", "The difference polynomial", "Level crossings", "A tangent family", "Through a given point", "Chord midpoints"]);
