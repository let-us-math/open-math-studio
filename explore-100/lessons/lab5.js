workshop(5,'Rewrite both sides using a common base.',(i,{graph,alt,pow})=>{
let b=[2,3,2,3,2,3,2,3][i],m=1+i%4,k=i-3,c=2*m-k,B=b*b,F=x=>pow(b,x+c-2*m),eq=`${b}^(x${sign(c)}) = ${B}^${m}`;
return [`Target ${B}^${m}`,`Solve ${eq}. The plot divides both sides by the right side.`,['Exponent input',-5,6,.25],k,`Match the two sides of ${eq}.`,`Write ${B} as ${b}².`,`Equating exponents gives x${sign(c)} = ${2*m}, so x = ${k}.`,x=>graph(eq,[-6,6,0,4],[F,()=>1],[[x,F(x)]],`x = ${x}   ·   ratio = ${fmt(F(x))}`,['Left ÷ right','Equality','Probe']),[
[`In ${eq}, what is the ratio of left to right at x = ${k+2}?`,B,'Two extra powers remain.',`The ratio is ${b}² = ${B}.`],
[`When is the left side of ${eq} larger?`,alt(`x above ${k}`,`x below ${k}`,`Only at ${k}`),'Compare the base with 1.',`The base ${b} exceeds 1, so the function increases through equality.`],
[`Replace the right side of ${eq} by its reciprocal. Find x.`,-2*m-c,'Negate its exponent.',`x${sign(c)} = −${2*m}, so x = ${-2*m-c}.`],
[`Square only the left side of ${eq}. Find the new x.`,m-c,'Double the whole left exponent.',`2(x${sign(c)}) = ${2*m}, giving ${m-c}.`]]]},
`What happens if both bases are inverted?|Both sides are reciprocated. Equality is preserved but inequalities reverse.
Why is the common base method valid?|A positive base other than 1 gives a strictly monotone function, so equal outputs force equal inputs.
Would base 1 still determine x?|No. Every real exponent gives the same output.
Can the exponential meet the horizontal axis?|No. Every finite real exponent gives a positive result.
Solve 2^(2x) − 5·2^x + 4 = 0.|Put u = 2^x. The roots 1 and 4 give x = 0 and 2.
Solve 9^x = 2·3^x + 3.|With u = 3^x, the roots are 3 and −1. Reject the negative root, leaving x = 1.
How many solutions has 2^x + 2^(−x) = 2?|Only x = 0. Multiply by 2^x and obtain (2^x − 1)² = 0.
When is 3^x + 3^(−x) smallest?|The two positive terms multiply to 1. Their sum is at least 2 with equality at x = 0.`,["Solve 9^x − 10·3^x + 9 = 0 by reducing it to a quadratic.", "!Set u = 3^x, so u is positive.;Substitute 9^x = u² to get u² − 10u + 9 = 0.;Factor as (u − 1)(u − 9) = 0, so u is 1 or 9.;Convert back to get x = 0 or x = 2.", "Express 9 as a power of 3.", "Both roots of the auxiliary quadratic are positive, so both give valid exponents."]);
// Interactive deck
if(typeof deck==="function")deck(5,`M Match each power to an equivalent expression.|4³:2⁶;9²:3⁴;8³:2⁹;27²:3⁶|Multiply exponents when raising a power to another power.
I Select x where 3^(x + 2) exceeds 81.|-1,0,1,2,3,4;4,5|81 = 3⁴, so x must exceed 2.
E Find the positive increasing curve that passes through (0, 1) and approaches zero on the left.|exp;log;cube|An increasing exponential has this horizontal asymptote.
F Turn exponent 2 into the exponent of (3^(2 + 1))² written as a power of 3.|2;6;+1;×2|The outer power doubles the whole exponent.
T The bars are values of 2ⁿ. Mark the terms above 5 but below 20.|1,2,4,8,16,32;3,4;0|Only indices 3 and 4 qualify.
P Plot (x, y) when 3ˣ = 9 and 3ʸ = 1/27.|2,-3|Reciprocating changes the sign of an exponent.
X Set u = 2ˣ. Build the monic polynomial for 4ˣ − 5·2ˣ + 4 = 0.|1;4|u² − 5u + 4 factors into (u − 1)(u − 4).
O Solve 9ˣ − 10·3ˣ + 9 = 0.|Set u = 3ˣ;Form u² − 10u + 9;Find u = 1 or 9;Recover x = 0 or 2|Both auxiliary roots are positive.`,["Common bases", "Which side wins?", "An exponential profile", "Power of a power", "Between two bounds", "Negative exponents", "Hidden quadratic", "Return to x"]);
