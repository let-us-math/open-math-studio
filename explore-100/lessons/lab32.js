course(32,'Interest is applied first. A deposit adds money at the end of the period and a repayment removes it. No intermediate rounding.',(i,{alt})=>{
let B=i<4?100:500,r=[0,.05,.1,.2][i%4],p=i<4?50:-50,g=1+r,u=[B],tag=`${B} at ${Math.round(100*r)}% with ${p>0?'deposits':'repayments'} of 50`,k=i%4+2;
for(let j=1;j<=6;j++)u.push(u[u.length-1]*g+p);
return [`Start with ${tag} per period.`,['Periods',0,6],k,`For ${tag}, show the balance after ${k*3} months if each period is three months.`,'Convert months to periods.',`${k*3} ÷ 3 = ${k}.`,v=>termsPlot(`Bₙ₊₁ = ${g}Bₙ${sign(p)}`,[u,u.map((_,j)=>B+p*j)],v,`Balance ≈ ${u[v].toFixed(2)}   ·   period ${v}`,['With interest','No interest']),
[`Starting with ${tag}, find the first closing balance.`,round(u[1]),'Multiply before the cash flow.',`${B} × ${g}${sign(p)} = ${round(u[1])}.`],
[`For ${tag}, compare the first closing balance with the opening balance.`,alt(u[1]===B?'Unchanged':u[1]>B?'Higher':'Lower',u[1]===B?'Higher':'Unchanged',u[1]<B?'Higher':'Lower'),'Compare the interest to the cash flow.',`The net change is ${round(u[1]-B)}.`],
[`Starting with ${tag}, find the second closing balance.`,round(u[2]),'Apply the same update to the first result.',`${round(u[1])} × ${g}${sign(p)} = ${round(u[2])}.`]]},
`Zero rate|How many deposits of 50 take 100 to 600 without interest?|10|Subtract the initial amount. → 500/50 = 10.|Why avoid the usual geometric quotient?|At zero rate it divides by zero. The contributions simply add.
Timing|At 5%, how much extra does one deposit of 50 earn if made at the start instead of the end?|2.5|Apply interest to 50. → 0.05 × 50 = 2.5.|What about every deposit?|The deposit component gains a factor of 1.05.
Compounding|At 10% per period, find the percentage growth of an untouched amount over two periods.|21|Square 1.1. → The growth factor 1.21 adds 21%.|Why not 20%?|The second period earns interest on earlier interest.
Reverse|With 20% interest and a final deposit of 50, what opening amount gives 290 after one period?|200|Undo the deposit first. → (290 − 50)/1.2 = 200.|How would beginning deposits change this?|Subtract 50 after dividing 290 by 1.2.
Repayment|How many payments of 50 clear a debt of 500 at zero rate?|10|Divide debt by payment. → 500/50 = 10.|When should payments stop?|At zero debt. A final payment may need adjustment.
Interest only|For debt 500 at 5%, what payment leaves the balance unchanged?|25|Cover interest alone. → 500 × 0.05 = 25.|What if the payment exceeds 25?|The balance falls and future interest falls with it.
Equilibrium|At 10%, which opening debt stays unchanged after paying 50?|500|Equate interest and payment. → 0.1B = 50.|Is this equilibrium stable?|No. Each deviation is multiplied by 1.1.
General rule|Derive the balance formula with multiplier g different from 1 and signed payment p.|!Start with Bₙ₊₁ = gBₙ + p.;Iterate to obtain gⁿB₀ + p(1 + g + … + g^(n−1)).;Multiply the parenthesised sum by g − 1 to obtain gⁿ − 1.;Thus Bₙ = gⁿB₀ + p(gⁿ − 1)/(g − 1).|Track how long each payment earns interest. → The last payment has exponent zero.|Can a debt grow despite regular repayments?|Yes. With 20% on 500, the first interest is 100, exceeding 50.`);
// Interactive deck
if(typeof deck==="function")deck(32,`B Assemble the extra cash needed to reach 600 from 100 without interest.|500;100;150;250;350|The deposits must total 500.
Y At 5% per period shade the interest earned on 100 over one period. A cell is one unit.|100;5|Five percent of 100 is 5.
F Begin with 100. Grow by 10% then deposit 50 at the end of the period.|100;160;×1.1;+50|Interest is applied before the contribution.
O Recover the starting amount when 20% growth and then a deposit of 50 produced 290.|Start at 290;Remove the deposit;Divide 240 by 1.2;Recover 200|Reverse operations in reverse order.
G In units of 100, plot a zero-interest debt starting at 4 with repayments of one unit per period.|-1;4;l|Subtract one for every period.
M Match debt to the payment keeping it constant at 5% interest.|200:10;500:25;800:40;1000:50|The payment equals the interest.
I At 10% per period with payments of 50, which opening balances shrink after one period?|100,200,400,500,600,700;0,1,2|Interest must be below 50.
C A debt starts at 500, grows 20% and has 50 repaid each period. Select true claims.|*First balance 550;*Second balance 610;*Interest exceeds the payment;Debt falls every period;First balance 540|The first interest is 100. The second is 110.`,["Build a balance", "A period of interest", "Deposit timing", "Reverse the update", "Pay down a debt", "Interest only", "Shrinking balances", "A growing debt"]);
