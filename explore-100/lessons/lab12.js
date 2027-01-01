workshop(12,'Start with f(x) = x². Compare a vertical stretch and a vertical translation.',(i,{graph,alt})=>{
let m=2+i%4,b=i<4?i+1:3-i,A=x=>m*x*x+b,B=x=>m*(x*x+b),d=B(0)-A(0),eq=`Scale ${m}, shift ${b}`;
return [`Order ${i+1}`,`${eq}. A stretches first. B translates first.`,['Input x',-4,4,.25],i%3+1,`For scale ${m} and shift ${b}, set x to the positive input where A = ${A(i%3+1)}.`,'Undo the shift before undoing the stretch.',`x² = (${A(i%3+1)} − (${b}))/${m} = ${(i%3+1)**2}. Take x = ${i%3+1}.`,x=>graph(eq,[-4,4,-24,60],[A,B],[[x,A(x),0],[x,B(x),1]],`A = ${A(x)}   ·   B = ${B(x)}`,['Stretch first','Shift first','Gap'],[[x,A(x),x,B(x)]]),[
[`With scale ${m} and shift ${b}, find B(2).`,B(2),'Translate the original output before multiplying.',`${m} × (4 + (${b})) = ${B(2)}.`],
[`For scale ${m} and shift ${b}, how do A and B compare?`,alt(d>0?'B always higher':'A always higher','They meet twice','They coincide'),'Cancel the common quadratic term.',`B − A = (${m} − 1)(${b}) = ${d}.`],
[`After stretching by ${m}, what shift reproduces shifting by ${b} first and then stretching?`,m*b,'Distribute the scale over the sum.',`${m}(f + (${b})) = ${m}f${sign(m*b)}.`],
[`With scale ${m} and shift ${b}, what is B(−7) − A(−7)?`,d,'Avoid calculating either large output.',`The gap is independent of x and equals ${m*b} − (${b}) = ${d}.`]]]},
`When do the operations commute for all functions?|For scale m and shift b, equality requires (m − 1)b = 0. Either m = 1 or b = 0.
Does the order matter with a constant starting function?|Yes. The difference remains 4 regardless of the original function.
What if the vertical scale is zero?|Stretching first then shifting gives 3. Shifting first then stretching gives 0.
Does a horizontal translation commute with a vertical stretch?|Yes. Both orders give m f(x − h).
How do you reverse A on outputs?|Subtract the shift first and divide by the nonzero scale. This recovers the original output.
What if the starting function has a restricted domain?|These vertical operations leave the input domain unchanged.
How does a negative scale change the graph?|It reflects outputs across the horizontal axis and stretches by the magnitude of the scale.
What happens if you combine two output maps mx + b and nx + c?|The outputs are mnx + mc + b and mnx + nb + c. They agree precisely when (m − 1)c = (n − 1)b.`,["When do the output maps A(y) = my + b and B(y) = ny + c commute for every input?", "!Substitute B into A to get mny + mc + b.;Reverse that order to get mny + nb + c.;Cancel the common term mny to require mc + b = nb + c.;Rearrange to get (m − 1)c = (n − 1)b.", "Only the constant terms can differ.", "The condition is necessary and sufficient because both compositions have the same slope."]);
// Interactive deck
if(typeof deck==="function")deck(12,`F For input 3, square first, double the output and then translate it up by 1.|3;19;²;×2;+1|The order gives 2(3²) + 1.
G Translate y = x² right by 2 then down by 3.|2;-3;q|Replace x by x − 2 before subtracting 3.
M Match the operation order to the final output starting at 2.|Add 3 then ×4:20;×4 then add 3:11;Square then add 3:7;Add 3 then square:25|The inner operation acts first.
P Starting at (1, 1), plot both outcomes of doubling the height and adding 1 in either order.|1,3;1,4|2y + 1 and 2(y + 1) differ by one.
V Combine the displacement for a shift 3 left then 2 down. Reach the target from the origin.|-3,-2;-3,0;0,-2;1,1;2,-1|Translations add component by component.
E Identify the graph of y = (x − 1)².|shift;square;down|The minimum moves right by one unit.
C Which pairs of operations commute for every starting function?|*Two vertical shifts;*Two vertical stretches;*Horizontal shift and vertical stretch;Add 2 and double output;Square output and add 1|Operations commute when reversing the order leaves the rule unchanged.
O Determine when A(y) = my + b and B(y) = ny + c commute.|Expand A after B;Compare with B after A;Cancel mny from both;Require (m − 1)c = (n − 1)b|Only the constant terms can differ.`,["Stretch then shift", "Move the origin", "Changing order", "Two possible images", "Compose translations", "Undo the map", "When order matters", "An algebraic test"]);
