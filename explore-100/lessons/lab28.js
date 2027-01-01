course(28,'P lies inside a circle on a horizontal diameter. Slide the second chord through P. Distances are positive lengths.',(i,{alt,PI,sqrt,sin,cos})=>{
let r=i+3,d=i%3+1,k=r*r-d*d,tag=`r = ${r}, OP = ${d}`;
return [`${tag}. The angle is measured from the rightward radius.`,['Angle',0,180,5],90,`For ${tag}, make the two pieces of the moving chord equal.`,'A radius that bisects this chord is perpendicular to it.','Both halves are equal when the chord is vertical.',v=>{
let {P,T,R,A,seg,arc,pt,end}=polarPlot(124/r),a=v*PI/180,c=cos(a),s=sin(a),z=sqrt(k+d*d*c*c),l=z-d*c,h=z+d*c;
arc([0,0],r,0,360,A);seg([-r,0],[r,0]);seg([d-h*c,-h*s],[d+l*c,l*s],T);pt([d,0],'P',R,10,19);pt([0,0],'O',P,-10,-12);end('PA × PB = PC × PD',`${l.toFixed(2)} × ${h.toFixed(2)} ≈ ${k}`,['Diameter','Moving chord','Intersection'])},
[`Calculate the invariant product for ${tag}.`,k,'Multiply the two portions of the diameter.',` (${r} − ${d})(${r} + ${d}) = ${k}.`],
[`What happens to the product as the second chord turns for ${tag}?`,alt('It stays fixed','It always increases','It doubles at 90°'),'Compare several directions.','Similar triangles exchange the two pairs of distances. Their products agree.'],
[`For ${tag}, find the square of the shortest chord length through P.`,4*k,'A fixed product has least sum at equal factors.',`The equal halves each have square ${k}, so the full length squared is ${4*k}.`]]},
`Diameter|For radius 3 and OP = 1, how long is the near portion of the diameter?|2|Subtract the offset. → 3 − 1 = 2.|What is the signed power of P?|OP² − r² = −8. The unsigned product is 8.
Centreward|Keep radius 4 but move P to the centre. Find the new product.|16|Both parts become radii. → 4² = 16.|Does the direction matter at the centre?|Every chord through it is a diameter.
Missing piece|A chord product is 16. One piece is 2. Find the other.|8|Divide the product by 2. → 16/2 = 8.|Is this possible in a circle of radius 5?|Yes. The lengths add to the diameter 10.
Tangent|An external point is 10 units from the centre of a circle of radius 6. Find the tangent length.|8|Use the right angle at contact. → √(100 − 36) = 8.|Why does the subtraction reverse outside?|The external point makes OP² larger than r².
Secant|From outside, a secant has external length 4 and total length 9. Find the tangent length.|6|Use the full secant length. → √(4 × 9) = 6.|What is the internal portion?|Subtract the external length to get 5.
Mean|Two positive chord pieces have product 25. Find their least possible sum.|10|Use AM–GM. → The equal pair 5 and 5 gives 10.|Can the sum be arbitrarily large in a fixed circle?|No. The diameter bounds every chord.
Recover P|In a circle of radius 9 the unsigned product at an interior point is 65. Find OP.|4|Subtract the product from r². → OP² = 81 − 65 = 16.|What is the locus of all such points?|A circle of radius 4 with the same centre.
Similarity|Chords AB and CD cross at P. Prove PA·PB = PC·PD.|!Compare triangles APC and DPB.;Their angles at P are vertically opposite and their angles at A and D subtend BC.;Similarity gives PA/PD = PC/PB.;Cross multiplication gives PA·PB = PC·PD.|Match endpoints carefully. → The two inscribed angles see the same arc BC.|Why exclude coincident chords from this proof?|The triangles collapse. The product identity still holds directly.`);
// Interactive deck
if(typeof deck==="function")deck(28,`H P lies one unit right of the centre of a radius-3 circle. Split the horizontal diameter at P.|6;4|The portions measure 4 and 2. Their product is 8.
D On a radius-4 circle choose the chord through its centre.|4;180|The longest chord is a diameter.
A Build a rectangle showing a chord product of 16 with shorter side 2 as width.|2;8|A missing segment has length 16/2.
P Mark the tangent contact points from (0, 5) to the circle with centre (0, 0) and radius √5.|-2,1;2,1|The radius and tangent are perpendicular. The contact height is 1 and x² = 4.
F Find the tangent length when a secant has external part 4 and total length 9. Begin with 4.|4;6;×9;√|The square of the tangent length is 36.
E Select the curve describing one positive chord length versus the other when the product is 1. Use its positive branch.|recip;line;root|The lengths vary inversely.
I For radius 4, mark the distances OP giving a strictly positive unsigned interior product.|0,1,2,3,4,5;0,1,2,3|For an interior point the product is 16 − OP².
O Prove PA·PB = PC·PD for intersecting chords AB and CD.|Compare triangles APC and DPB;Match vertical and inscribed angles;Write PA/PD = PC/PB;Cross multiply|Similarity fixes the product for every direction.`,["Across a diameter", "Through the centre", "Find the other piece", "Tangent contact", "An external secant", "Constant product", "Inside the circle", "Similar triangles"]);
