course(39,'Build a rectangle from squares. Each new square uses the current long side. Use F₁ = F₂ = 1 and add neighbours to get the next term.',(i,{alt})=>{
let F=[0,1,1];while(F.length<14)F.push(F[F.length-1]+F[F.length-2]);let n=i+3,tag=`F${n} = ${F[n]}`;
return [`Track the long-to-short ratio after adding n squares. The target is ${tag}.`,['Squares n',2,11],n,`Stop when the shorter rectangle side first reaches ${F[n]}.`,'The shorter side is the newest square size.',`The ${n} squares give dimensions ${F[n]} by ${F[n+1]}.`,v=>{
let {line,add,P,T,R,A,label,finish}=sketch(),tiles=[[0,0,1]],l=0,r=1,b=0,t=1;
for(let j=2;j<=v;j++){let d=F[j];switch(j%4){case 2:tiles.push([r,b,d]);r+=d;break;case 3:tiles.push([l,t,d]);t+=d;break;case 0:l-=d;tiles.push([l,b,d]);break;case 1:b-=d;tiles.push([l,b,d]);break}}
let s=Math.min(490/(r-l),256/(t-b)),X=x=>280+s*(x-(r+l)/2),Y=y=>180-s*(y-(b+t)/2);
tiles.forEach(([x,y,d],j)=>{let c=j%2?P:T;add(`<rect x="${X(x)}" y="${Y(y+d)}" width="${s*d}" height="${s*d}" fill="${c}" fill-opacity=".09" stroke="${c}" stroke-width="1.2"/>`);
let k=(j+1)%4,[cx,cy]=[[x+d,y],[x+d,y+d],[x,y+d],[x,y]][k],start=(k+1)*Math.PI/2;
let arc='';for(let z=0;z<=30;z++){let angle=start+z*Math.PI/60;arc+=(z?'L':'M')+X(cx+d*Math.cos(angle))+' '+Y(cy+d*Math.sin(angle))}add(`<path d="${arc}" fill="none" stroke="${R}" stroke-width="2"/>`);if(s*d>32)label(X(x+d/2),Y(y+d/2)+4,d,c,14)});
label(280,24,`${F[v+1]} / ${F[v]} ≈ ${fmt(F[v+1]/F[v])}`);finish('Rₙ = Fₙ₊₁ / Fₙ','Fibonacci tiling with quarter circles',[[P,'Even square'],[T,'Odd square'],[R,'Circular arcs']])},
[`Given ${tag}, find the longer side at this step.`,F[n+1],'Add the preceding square size.',`${F[n]} + ${F[n-1]} = ${F[n+1]}.`],
[`At ${tag}, how do you update the ratio R to get the next ratio?`,alt('1 + 1/R','1 + R','R²'),'Divide the next sum by the current longer side.','The new ratio is (long + short)/long = 1 + 1/R.'],
[`For ${tag}, find the combined area of the first ${n} squares.`,F[n]*F[n+1],'Use the enclosing rectangle.',`${F[n]} × ${F[n+1]} = ${F[n]*F[n+1]}.`]]},
`Start|What is the perimeter after three squares?|10|The rectangle is 2 by 3. → Twice their sum is 10.|Are the arcs an exact logarithmic spiral?|No. Each arc has constant radius within its square.
Ratio|Which integer is closest to 5/3?|2|Compare distances. → 5/3 is closer to 2.|What happens after applying 1 + 1/R?|The next ratio is 8/5, below the golden ratio.
Neighbouring terms|Find the greatest common divisor of 5 and 8.|1|Repeatedly subtract the smaller. → The pair reduces to 1 and 1.|Why are neighbours always coprime?|Subtraction preserves the common divisors and walks back to the initial pair.
Identity|Evaluate 5 × 13 − 8².|1|Compare neighbouring products. → 65 − 64 = 1.|What about 8 × 21 − 13²?|It is −1. The sign alternates.
Area|How much area is added by the eighth square?|441|Its side is 21. → 21² = 441.|Why can the next square always fit?|The current longer side is the sum of the previous side lengths.
Limit|If L = 1 + 1/L, find L² − L.|1|Multiply by L. → L² = L + 1.|Which root could be a positive ratio?|Only (1 + √5)/2.
Uniqueness|How many positive roots has x² − x − 1 = 0?|1|Use the product of the roots. → The discriminant is positive and the product is −1.|Does a fixed point alone prove convergence?|No. The updates must approach it.
Convergence|Prove the ratios converge to the positive root φ of x² = x + 1.|!Use Rₙ₊₁ = 1 + 1/Rₙ and φ = 1 + 1/φ.;Subtract and take magnitudes to get error multiplied by 1/(φRₙ).;Every Rₙ is at least 1, so that factor is at most 1/φ below 1.;The geometric error bound tends to zero, proving convergence.|Bound the change in error. → Positivity gives a uniform contraction relative to φ.|Why alternate around φ?|Subtraction before taking magnitudes reverses the error sign.`);
// Interactive deck
if(typeof deck==="function")deck(39,`A Tile the rectangle after adding squares of sides 1, 1 and 2. Keep the longer side horizontal.|3;2|Total area 6 fills a 3 by 2 rectangle.
F Turn the ratio 3/2 into the next ratio of consecutive Fibonacci terms.|1.5;1.6666666666666667;1/x;+1|The next ratio is 1 + 2/3 = 5/3.
H Divide the total 13 into consecutive Fibonacci numbers, larger first.|13;8|8 + 5 = 13.
B Reconstruct 8² + 1 using the product of its Fibonacci neighbours. Select the two partial products 5×10 and 5×3.|65;50;15;8;40|5 × 13 = 65, one more than 64.
M Match square number to side length, starting with two unit squares.|5:5;6:8;7:13;8:21|Each new side is the sum of the preceding two.
T Mark all displayed ratios greater than φ ≈ 1.61803.|1,2,1.5,1.667,1.6,1.625;1,3,5;1|The ratio passes back and forth across its limit.
I Select positive integer x satisfying x² − x − 1 above zero.|-2,-1,0,1,2,3,4;4,5,6|The positive root lies strictly between 1 and 2.
O Prove the Fibonacci ratio limit.|Use Rₙ₊₁ = 1 + 1/Rₙ;Subtract φ = 1 + 1/φ;Express the absolute error multiplier as 1/(φRₙ);Bound by 1/φ below 1|The errors shrink geometrically because Rₙ ≥ 1.`,["Tile the rectangle", "Update the ratio", "Consecutive sides", "A product identity", "Square sizes", "Around the golden ratio", "A limiting polynomial", "A shrinking error"]);
