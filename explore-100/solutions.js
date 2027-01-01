function solveCase(c,seed){
 let {kind:k,d}=c,N=d.map(Number),[a,b,h]=N,arr=t=>t.split(',').map(Number),seq=n=>Array.from({length:n},(_,i)=>i),move=(x,y,t=0)=>Array(Math.abs(x-y)).fill(x>y?t:t+1),m=[];
 switch(k){
 case 'M':return d.flatMap((_,n)=>[n,n+10])
 case 'C':return seq(d.length).filter(i=>d[i][0]==='*')
 case 'O':return seq(d.length)
 case 'I':case 'T':return arr(d[1])
 case 'P':return d.map(t=>{let [x,y]=arr(t);return 40+x-9*y})
 case 'G':return [...move(a===0?1:0,a),...move(0,b,2)]
 case 'E':return [0]
 case 'Y':return move(0,b)
 case 'Z':{let x=0,y=0;for(let t of [...d.slice(2),a+','+b]){let [u,v]=arr(t);m.push(...Array(u-x).fill(0),...Array(v-y).fill(1));x=u;y=v}return m}
 case 'B':case 'V':for(let p=1;p<2**(d.length-1);p++){let t=seq(d.length-1).filter(j=>p>>j&1);if(levelModel(c,t,seed).ok)return t}throw Error('unreachable '+c.prompt)
 case 'X':return N
 case 'J':return move(0,a)
 case 'H':return move(0,b)
 case 'R':return move(b/h,a/h)
 case 'D':return move(0,b/15)
 case 'A':return [...move(1,a),...move(1,b,2)]
 case 'W':return [...move(1,a),...move(0,b,2)]
 case 'F':return seq(d.length-2)
 }
 throw Error(k)
}
function modelAnswer(){
 let limits=model.controlList?.(i,j)||chapters[i][4]
 function seek(k,w){if(k===limits.length)return q.key(w)?w:null
 let [,l,h,s]=limits[k];for(let p=l;p<=h+.000001;p+=s){let hit=seek(k+1,w.concat(round(p)));if(hit)return hit}}
 const goal=q.goal||seek(0,[])
 return goal.map((x,k)=>limits[k][0]+' = '+fmt(x)).join(' · ')
}
function boardAnswer(c){
 let moves=solveCase(c,active*177+i),m=levelModel(c,moves,active*177+i),d=c.d
 if(!m.ok)throw Error('Invalid solution '+active+' '+i)
 switch(c.kind){
 case 'C':return moves.map(x=>d[x].slice(1)).join(' • ')
 case 'O':return d.join(' → ')
 case 'M':return d.map(x=>x.replace(':',' ↔ ')).join(' • ')
 case 'B':return moves.map(x=>d[x+1]).join(' + ')+' = '+d[0]
 case 'F':return 'Start at '+d[0]+' → '+d.slice(2).join(' → ')+' → '+d[1]
 case 'V':return moves.map(x=>'('+d[x+1]+')').join(' → ')
 case 'P':return d.map(x=>'('+x+')').join(', ')
 case 'X':return 'Roots '+d.join(', ')
 case 'Z':return moves.map(x=>x?'Up':'Right').join(' → ')
 case 'J':return 'Launch slope '+d[0]
 case 'Y':return 'Shade '+d[1]+' of '+d[0]
 case 'A':return 'Width '+d[0]+', height '+d[1]
 case 'H':return 'Left '+d[1]+', right '+(+d[0]-d[1])
 case 'R':return d[0]+'°'
 case 'D':return 'Angle '+d[1]+'°'
 case 'W':return 'Amplitude '+d[0]+', delay '+d[1]
 case 'E':return 'Choose the graph of '+({square:'x²',down:'−x²',cube:'x³',abs:'|x|',neg:'−x',line:'x',recip:'1/x',exp:'eˣ',log:'ln x',sine:'sin x',cos:'cos x',flat:'1',zero:'0',root:'√x',bell:'exp(−x²)',shift:'(x−1)²',bend:'x³−3x',step:'sign(x)',ramp:'max(x,0)',v:'−|x|'}[d[0]]||d[0])
 default:return String(m.expected||m.status)
 }
}
function workedAnswer(){
 const result=q.board?boardAnswer(q.board):q.choices==='lab'?modelAnswer():q.choices==='order'?q.key.join(' → '):Array.isArray(q.choices)?q.choices[q.key]:q.key+(q.percent||q.ask.toLowerCase().includes('as a percentage')||q.story.includes('upper-tail percentage')&&q.choices==='num'?'%':'')
 let reason=q.why
 if(q.hint&&q.hint!==reason&&!reason.startsWith(q.hint)&&!q.board&&!q.verdict&&!q.extended)reason=q.hint+'<br>'+reason
 return '<p>'+reason+'</p><div class="solution"><b>Answer</b><br>'+result+'</div>'
}
const extraSteps={
1:['At the highest point the slope is zero. Solve 2−x=0. The slope changes from positive to negative at x=2.','The greatest possible value of 7−(x−3)² is 7, attained at x−3=0. Points equally far from x=3 have equal heights.','Complete the square by adding and subtracting 9. The profile becomes 7−(x−3)², so the peak occurs at x=3 and has height 7.','The span is 8−(−2)=10. The axis bisects it, so the distance from either end to the axis is 10/2=5.','At contact x²−4x−c=0 has a repeated root. Its discriminant 16+4c must be zero, giving c=−4.','For a vertical parabola with vertex at the origin, x²=4py. Hence 4p=12 and p=3.','Differentiate 24u−2u³ to obtain 24−6u². The positive zero has u²=4. The derivative changes from positive to negative at u=2.','The roots sum to 8, so a positive product c makes both real roots positive. Distinct roots require 64−4c > 0. Thus 0 < c < 16, giving integers 1 through 15.'],
21:['Reflect the point across the vertical axis. This preserves sine and changes the sign of cosine. The new angle is 180°−140°=40°.','Arc length s=rθ when θ is in radians. Thus θ=9/6=3/2.','Since sec θ=1/cos θ, exclude the two vertical radii where cos θ=0. They occur at 90° and 270°.','One cycle requires 3x to increase by 360°, so the period is 360°/3=120°.','cos² θ=1−25/169=144/169. In quadrant II cosine is negative, giving −12/13.','The rotation maps (x,y) to (−y,x). Therefore (−3,4) maps to (−4,−3).','The unit vector (sin x,cos x) has largest dot product with (5,12) when parallel to it. Its maximum is √(25+144)=13.','Factor to obtain 2 cos x(sin x+1)=0. Cosine vanishes at 90° and 270°. The solution of sin x=−1 is already included.'],
35:['Each move adds one to exactly one coordinate. Two right moves and two up moves require 2+2=4 moves.',null,'Each letter except the first has one preceding gap. There are 6−1=5 comparisons.','The route has two R and five U moves. Swapping gives five R and two U moves, so the endpoint is (5,2).','Every path either uses the centre or avoids it. These groups are disjoint. The missing group has 6−4=2 paths.','The three sections each move right once and up once. Their independent choices give 2 × 2 × 2 = 8.','Write the endpoint as (7−k,k). Every integer k from 0 through 7 is possible, giving 7−0+1=8 endpoints.'],
41:['Average velocity is (s(4)−s(2))/(4−2)=(16−4)/2=6.','The limiting slope is 6. The secant gives 5.8, so the absolute error is |5.8−6|=0.2.','Differentiate to get 2x. Solve 2x=14 by dividing both sides by 2.','The tangent slope at x=−2 is 2(−2)=−4. Perpendicular slopes multiply to −1, giving −1/(−4)=1/4.','The derivative is 3t²−12. Setting it to zero gives t²=4. There are two inputs, −2 and 2.','For negative t the graph is −t and for positive t it is t. The slope jump is 1−(−1)=2.','At t=3 the height is 9 and the slope is 6. Moving by 0.2 along the tangent gives 9+6(0.2)=10.2.','Expand (x+h)² and subtract x²+2xh. The remaining error is h². Hence |h| ≤ √0.09=0.3.'],
71:['The length is √((−5)²+12²)=√169=13.','Equal absolute coordinates give a 45° reference angle. The third quadrant gives 225°, equivalent to −135° in the principal range.','Expand i(2−7i)=2i−7i²=7+2i. Read the real coefficient.','Multiply (2+3i)(2−3i)=4−9i²=4+9=13.','Arguments add to 220°. Subtract one turn to get 220°−360°=−140°.','Write 2026=4×506+2. As i⁴=1, the power reduces to i²=−1.','The roots divide a full turn equally, so 24° × count = 360°. The count is 15.','Subtract the squared distances to cancel y². This gives 8x−16=25−9=16, hence 8x=32.'],
81:['Three per hundred gives 10,000 × 3/100 = 300 damaged parcels.','The missed proportion is 1−0.90=0.10. Multiply by 300 to get 30.','Use the intact group as the denominator. Its 9,700 parcels give 9,700 × 2/100 = 194 false flags.','Both groups count towards the denominator. The fraction is 270/(270+194)=270/464.','Updated odds are 3 to 9. The probability is 3/(3+9)=1/4, or 25%.','Conditional independence gives 0.1 × 0.1=0.01 for a double miss. The expected count is 300 × 0.01=3.','For f false flags, 720/(720+f) ≥ 0.9. Hence 720+f ≤ 800 and the largest f is 80.','Let c be the cost per miss. Balance the saving 40c against the extra cost 240. Then c=240/40=6.']
}
