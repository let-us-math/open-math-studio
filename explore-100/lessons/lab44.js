course(44,'The input t controls u, which controls y. Multiply the two local rates to find how fast y changes with t.',(i,{graph,alt})=>{
let m=[1,2,-1,3,-2,1,2,-3][i],b=i-3,F=t=>m*t+b,G=t=>F(t)**2,k=i%2?-1:1,tag=`u = ${m}t${sign(b)}`;
return [`Use ${tag} and y = u².`,['Time t',-2,2,.25],k,`For ${tag}, adjust t until dy/dt = ${2*m*F(k)}.`,'Use dy/dt = 2u × m.',`Solve 2 × ${m} × u = ${2*m*F(k)}. Then u = ${F(k)} and t = ${k}.`,t=>graph(tag,[-2,2,-12,Math.max(20,G(-2),G(2))],[F,G],[[t,F(t),0],[t,G(t),1]],`u = ${F(t)}   ·   y = ${G(t)}   ·   dy/dt = ${2*m*F(t)}`,['Inner u','Outer y','Tangent'],[[-2,G(t)+2*m*F(t)*(-2-t),2,G(t)+2*m*F(t)*(2-t),2,'']]),
[`For ${tag}, find dy/du at t = 0.`,2*b,'Take the derivative with respect to u only.',`At t = 0, u = ${b}, giving 2u = ${2*b}.`],
[`For ${tag}, which formula gives dy/dt for every t?`,alt(`${2*m}u`,`${m}u`,`2u²`),'Multiply the outer derivative by the signed inner rate.',`2u × (${m}) = ${2*m}u.`],
[`For ${tag}, find the second derivative of y with respect to t.`,2*m*m,'Differentiate the first rate, remembering that u changes.',`2 × (${m})² = ${2*m*m}.`]]},
`Local rate|For u = t − 3, at what t does y stop decreasing and start increasing?|3|The square is least at u = 0. → Solve t − 3 = 0.|Why is the derivative zero although u moves?|The outer function has zero slope there.
Velocity|A square side grows at 2 cm/s. At side 5 cm, find the area rate in cm²/s.|20|Multiply the area derivative 2u by 2. → 2 × 5 × 2 = 20.|Why are the units squared centimetres per second?|Multiplying a length by a length per second gives area per second.
Direction|At u = −2 and du/dt = −1, find the rate of u².|4|Two negative factors multiply. → 2(−2)(−1) = 4.|Can a decreasing input give an increasing output?|Yes. Squaring grows as a negative input moves farther from zero.
Three layers|Let z = 5y. For u = 3t at t = 1, find dz/dt.|90|Multiply all three rates. → 5 × 6 × 3 = 90.|What if z is constant?|The outer derivative is zero, so the overall rate vanishes.
Reverse|If dy/dt = −12 and u = 3, find du/dt.|-2|Divide by 2u. → −12/6 = −2.|When is this division invalid?|At u = 0 the outer derivative is zero.
Cubic|Replace the square by y = u³. If u = 2 and du/dt = 1, find dy/dt.|12|Differentiate the cube. → 3 × 2² × 1 = 12.|What if the inner rate doubles?|The instantaneous rate doubles at the same u.
Acceleration|At a time when u = 3, u′ = 2 and u″ = 1, find the second derivative of u².|14|Use the product rule on 2uu′. → 2(2² + 3 × 1) = 14.|Why does a second term appear?|The inner rate now changes with time.
Limit argument|Derive the rate of y = u² directly when u is differentiable in t.|!For a nonzero time step h let Δu be the input change.;Factor the output change as (2u + Δu)Δu.;Divide by h to get (2u + Δu)(Δu/h).;As h tends to zero, Δu tends to zero and the rate tends to 2u times u′.|Avoid dividing by Δu. → The proof still works if Δu happens to be zero.|What guarantee makes Δu vanish?|Differentiability of u implies continuity at that time.`);
// Interactive deck
if(typeof deck==="function")deck(44,`F Evaluate y = (t − 3)² from t = 1 by composing functions.|1;4;-3;²|The signed intermediate value is −2.
A A square has side 5. Build the narrow rectangle of length 10 horizontally and width 2 representing its instantaneous area rate at speed 2.|10;2|The rate is 2u times u′ = 20 square units per time unit.
V The input u moves left by 1 while the output y rises by 4. Combine their signed changes in the (u, y) plane.|-1,4;-1,0;0,4;2,-1|Opposite signed changes give a negative ratio.
M With z = 5u² and u = 3t, match t to dz/dt.|0:0;1:90;2:180;−1:−90|Differentiate 45t² to get 90t.
I Choose u where y = u² increases in time if u′ = −2.|-3,-2,-1,0,1,2,3;0,1,2|The signed rate −4u must be positive.
G Draw the line giving dy/du against u when y = u².|2;0;l|The derivative is twice the input.
B Combine both contributions to y″ when y = u², u = 3, u′ = 2 and u″ = 1.|14;8;6;3;4|Twice the squared inner rate gives 8. Twice u times acceleration gives 6.
O Derive the chain rule for a square without dividing by Δu.|Write (u + Δu)² − u²;Factor as (2u + Δu)Δu;Divide by the time change h;Take the limit 2u·u′|The proof remains valid even if the inner change vanishes.`,["Inside the square", "Expanding area", "Two signed changes", "Three layers", "The sign of the rate", "The outer derivative", "A second rate", "A limit argument"]);
