course(35,'Move only right or up from (0, 0). Each dot counts routes to that point. The highlighted point is the destination.',(i,{alt})=>{
let w=i%4+2,h=i<4?2:3,C=(n,r)=>{let z=1;for(let j=1;j<=r;j++)z=z*(n-j+1)/j;return z},tag=`(${w}, ${h})`;
return [`The final destination is ${tag}. The slider changes the top row.`,['Up moves',0,4],h,`With ${w} right moves, use ${w+h} moves altogether.`,'Subtract the required right moves.',`You need ${h} up moves.`,v=>{let {line,label,dot,finish,P,T,R,A,I}=sketch(),X=x=>60+x*440/w,Y=y=>291-y*57;
for(let j=0;j<=v;j++)line(60,Y(j),500,Y(j),A);for(let k=0;k<=w;k++)line(X(k),291,X(k),Y(v),A);
for(let x=0;x<=w;x++)for(let y=0;y<=v;y++){dot(X(x),Y(y),x===w&&y===v?R:x*y?P:T);label(X(x),Y(y)-13,C(x+y,y),I,16)}
label(280,24,`${C(w+v,v)} routes to (${w}, ${v})`);finish('Routes = C(right + up, up)','Count paths by adding the two incoming counts.',[[T,'Boundary'],[P,'Interior'],[R,'Destination']])},
[`How many routes lead to ${tag}?`,C(w+h,h),'Choose which steps go up.',`Choose ${h} positions among ${w+h}, giving ${C(w+h,h)}.`],
[`At ${tag}, which two counts must be added?`,alt(`${C(w+h-1,h)} and ${C(w+h-1,h-1)}`,'0 and 1','1 and 2'),'Inspect the left and lower neighbours.','Every final step comes from exactly one of those two neighbours.'],
[`How many routes to ${tag} pass through (1, 1)?`,2*C(w+h-2,h-1),'Count prefixes and suffixes independently.',`There are two prefixes and ${C(w+h-2,h-1)} possible continuations. Multiply them.`]]},
`Small grid|How many routes to (2, 2) avoid (1, 1)?|2|Subtract the forbidden routes. → 6 − 4 = 2.|What distinguishes these paths?|Both first steps go in the same direction.
Last move|How many routes to (3, 2) end with an upward move?|4|Remove the final step. → There are four routes to (3, 1).|What fraction is that?|4/10 = 2/5.
One turn|How many routes to (4, 2) change direction exactly once?|2|Group identical moves. → All rights first or all ups first.|Could a path have zero turns?|No. Each direction must occur.
Symmetry|How many routes end at (2, 5)?|21|Swap the axes. → C(7, 2) = 21.|Why are opposite entries of Pascal rows equal?|Choosing the up positions also chooses the complementary right positions.
Checkpoints|How many routes to (2, 3) begin with two upward moves?|3|Remove the prefix. → The remaining up move can occupy any of three positions.|Why not add the counts of successive sections?|Each prefix pairs with every suffix, so multiply.
Diagonal|For (3, 3), how many routes go through (2, 2)?|12|Choose each part independently. → 6 × 2 = 12.|What if (1, 1) is required too?|Each of three short sections has two choices, giving 8.
Row sum|How many unrestricted words of length 7 use only R and U?|128|Each letter has two choices. → 2⁷ = 128.|How does this relate to Pascal’s triangle?|Sum the route counts over all endpoints on the seventh diagonal.
Recurrence|Prove Pascal’s rule for C(n, k) when 0 is below k and k is below n.|!Represent choices by n moves with k upward steps.;Partition routes according to the final move.;Deleting it leaves C(n−1, k) or C(n−1, k−1) routes.;The disjoint counts sum to C(n, k).|Use a disjoint split. → No route can have both final moves.|What gives the edge values 1?|All movements are forced when one direction is absent.`);
// Interactive deck
if(typeof deck==="function")deck(35,`Z Trace a shortest route to (2, 2) through the centre.|2;2;1,1|There are two ways to the centre and two ways onward, giving four routes.
P In a lattice with right and up moves, plot both possible predecessors of (3, 2).|2,2;3,1|Undo one right move or one up move.
T A log shows the number of turns for five couriers. Mark every rider who could have used a shortest route to (4,2).|0,1,2,4,5;1,2,3;0|Both directions must appear. Two U moves can each create at most two turns. One, two and four turns are all possible.
M Reflect each destination in y=x. Match it to its image.|(2,1):(1,2);(3,2):(2,3);(1,4):(4,1);(4,4):(4,4)|Exchange horizontal and vertical counts. Points on the mirror stay fixed.
B The centre of a 4 by 2 grid is closed. Balance all 15 routes using the counts of blocked and surviving routes.|15;9;6;8;5|Three ways in times three ways out gives nine blocked routes. Six survive.
Y Of 20 shortest routes to (3, 3), shade the ones that go through (2, 2).|20;12|Six paths to the checkpoint times two onwards gives twelve.
I Which numbers of upward moves in seven steps give more than 20 routes?|0,1,2,3,4,5,6,7;2,3,4,5|The central counts are 21, 35, 35 and 21.
O Prove the Pascal recurrence.|Partition by the last move;Delete that move;Count the two predecessor classes;Add the disjoint totals|Every path belongs to exactly one final-move class.`,["Trace a delivery","Undo one move","Possible turns","Mirror destinations","Audit a closure","Through a vertex","Choose upward moves","A counting argument"]);
