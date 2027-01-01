workshop(22,'A wave has the form D + A sin(360°(t − h)/T). The shift h marks an upward crossing of the middle line.',(i,{graph,alt,sin,PI})=>{
let a=i%4+1,t=i<4?4:8,d=i-3,k=(i%4)*t/4,eq=`${d} + ${a} sin(360°(t − h)/${t})`,peak=k+t/4;
return [`Signal ${i+1}`,`Use y = ${eq}. Choose 0 ≤ h below one period.`,['Shift h',0,t-.25,.25],k,`For signal ${i+1}, place the first peak after t = 0 at t = ${peak}.`,'A peak is one quarter period after an upward crossing.',`Subtract ${t/4} from ${peak}. The shift is ${k}.`,h=>{let F=x=>d+a*sin(2*PI*(x-h)/t);graph(eq,[0,2*t,d-2*a,d+2*a],[F,()=>d],[[h,d,1],[h+t/4,d+a],[h+3*t/4,d-a]],`Shift = ${h}   ·   Period = ${t}   ·   Amplitude = ${a}`,['Wave','Midline','Extrema'])},[
[`For signal ${i+1}, find the distance from trough to crest in output units.`,2*a,'The amplitude measures half this distance.',`(${d+a}) − (${d-a}) = ${2*a}.`],
[`What is the smallest positive shift that leaves signal ${i+1} unchanged?`,alt(String(t),String(t/2),String(t*2)),'A half-turn reverses the deviation.',`The sine repeats after one complete turn, or ${t} time units.`],
[`For signal ${i+1}, the peak occurs at ${peak}. When is the next trough?`,peak+t/2,'Move half a cycle forward.',`${peak} + ${t/2} = ${peak+t/2}.`],
[`Signal ${i+1} has h = ${k}. Replace sine with cosine, keeping positive amplitude. Give the equivalent shift in [0, ${t}).`,peak%t,'An unshifted cosine starts at a maximum.',`Align the cosine peak at ${peak}. Reduce modulo ${t} to get ${peak%t}.`]]]},
`Is a phase shift unique?|No. Adding any whole number of periods gives the same signal.
How does a negative amplitude affect the phase?|Reversing the sign is equivalent to shifting by half a period.
Recover the middle line from the two extreme heights.|Average them. The positive and negative amplitude cancel, giving −1.
How many times does the wave meet its midline in one half-open cycle?|Twice. The two crossings are half a period apart.
What is the angular frequency in radians per time unit?|Divide 2π by 8 to obtain π/4.
What can go wrong if you sample once per period?|Every reading has the same phase. A varying wave can appear constant.
If time is doubled inside the sine function, what happens to the period?|The phase advances twice as fast. The new period is 4.
Why might two waves with different frequencies agree at integer times?|Adding 360 degrees per time unit adds a whole number of turns at every integer sample. Their intermediate values can differ.`,["Prove that integer-time samples cannot distinguish frequencies f and f + 1 cycles per unit time with identical phase and amplitude.", "!Write the original phase at integer n as 360°fn + φ.;Replacing f with f + 1 adds 360°n to that phase.;Integer n makes this a whole number of turns.;Sine therefore gives the same output at every integer sample.", "Compare angles modulo one turn.", "The waves can differ between samples. This effect is called aliasing."]);
// Interactive deck
if(typeof deck==="function")deck(22,`W Fit a period-8 signal with maximum 4, minimum −4 and first peak at t = 3.|4;1;8|Amplitude is 4. The peak comes a quarter-period after the rising zero.
T The bars sample a wave. Select the two peak times.|0,2,0,-2,0,2,0,-2;1,5;0|The peaks repeat every four units.
H Split a vertical range of 10 into the distances from the midline to crest and trough.|10;5|The midline bisects the range.
R Set the phase angle for a quarter-cycle delay of a sine wave. Use the equivalent positive angle.|270;0;15|Subtracting 90° is the same as adding 270°.
P Plot the crest and trough of y = 2 sin(πt/2) in the first full cycle starting at t = 0.|1,2;3,-2|The period is 4, with extrema at 1 and 3.
M Match period T to angular frequency in radians per time unit.|2:π;4:π/2;8:π/4;1:2π|Divide 2π by T.
E Which sketch starts at its maximum when the input is zero and oscillates?|cos;sine;bell|Cosine starts at 1 and repeats.
C Select frequencies in cycles per second that give the same integer-second samples as a 0.2 Hz sine, with zero phase.|*0.2;*1.2;*2.2;0.4;0.8|Adding a whole number of turns per second leaves the samples unchanged.`,["First crest", "Read the spacing", "Find the amplitude", "A delayed phase", "Crest and trough", "Angular frequency", "Sine or cosine?", "Hidden frequencies"]);
