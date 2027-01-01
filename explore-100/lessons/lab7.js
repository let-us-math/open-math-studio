workshop(7,'Split a fixed length into two nonnegative parts. Use them as the sides of a rectangle.',(i,{graph,alt})=>{
let a=i+2,s=2*a,F=x=>x*(s-x);
return [`Sum ${s}`,`The sides are x and ${s} − x. A zero side gives zero area.`,['Width x',0,s,.5],a,`Maximise area when the side lengths add to ${s}.`,'Compare a pair of widths equally far from the midpoint.',`The area is ${a*a} − (x − ${a})². The square vanishes at ${a}.`,x=>graph(`Area = x(${s} − x)`,[0,s,0,4*Math.ceil(a*a/4)],[F],[[x,F(x)]],`${x} × ${s-x}   ·   Area = ${F(x)}`,['Area','Upper bound','Current width'],[[0,a*a,s,a*a,1],[x,0,x,F(x)]]),[
[`With side sum ${s}, how much area is lost at width ${a-2}?`,4,'Compare with the square.',`The deficit is (${a-2} − ${a})² = 4.`],
[`Which expression equals the area deficit for sum ${s}?`,alt(`(x − ${a})²`,`(x − ${s})²`,`x² + ${a*a}`),'Complete the square.',`${a*a} − x(${s} − x) = (x − ${a})².`],
[`Two positive numbers have product ${a*a}. What is their least sum?`,s,'Apply the same bound with the sum unknown.',`Their arithmetic mean is at least √${a*a} = ${a}. Equal numbers attain ${s}.`],
[`Prove the area bound for a sum of ${s}.`,`!Write the sides as ${a} + t and ${a} − t.;Multiply to get ${a*a} − t².;Use t² ≥ 0 to bound the area by ${a*a}.;Equality requires t = 0, so the sides coincide.`,'Use the deviation from the mean.',`The greatest area is ${a*a}, attained only by the square.`]]]},
`What happens if widths must be different integers?|The smallest possible nonzero deviation is 1, so the best area is 3.
Can a positive real rectangle have area arbitrarily close to zero?|Yes. Take one side arbitrarily small and the other close to 6.
What if the two sides have a fixed difference of 4?|Their deviations from 4 are ±2, so the area is 16 − 4 = 12.
Find the smallest value of x + 25/x for positive x.|The product is 25, so the sum is at least 10. Equality occurs at x = 5.
For x + 2y = 12 with positive sides, maximise xy.|Apply the bound to x and 2y. Then 2xy ≤ 36, so the maximum is 18.
Does the product bound still hold for signed numbers with sum 14?|Yes. The identity 49 − (x − 7)² holds for all real x. A negative product has no real square root.
Find the maximum product of two positive integers of sum 17.|The mean is 8.5. The closest integers are 8 and 9, giving 72.
Extend the idea to four positive numbers with sum 36.|Apply AM–GM to each pair and then to the two pair means. The product is at most 9⁴, attained when all are 9.`,["Prove the maximum product of four nonnegative numbers with sum 36.", "!Group the numbers in pairs with sums u and 36 − u.;Bound each pair product by the square of its mean.;The full product is at most [u(36 − u)/4]², at most 81².;Equality requires equal pair sums and equal members, so all four are 9.", "Apply the two-number result at two different levels.", "The sharp maximum is 6561. Equal members attain each intermediate bound."]);
// Interactive deck
if(typeof deck==="function")deck(7,`A Use perimeter 8 to maximise the area of a rectangle.|2;2|The equal sides give the largest product.
H With total 6, find the unequal positive integer split of greatest product. Keep the left side shorter.|6;2|2 and 4 are closest to equality among unequal integer pairs.
T These bars are areas x(8 − x) for consecutive widths. Select all areas within one of the maximum.|7,12,15,16,15,12,7;2,3,4;1|The loss is (x − 4)².
P Mark both ordered pairs with positive integer coordinates, sum 5 and product 6.|2,3;3,2|The values 2 and 3 can switch places.
Y Shade the greatest possible value of xy when x + y = 12. Each cell represents one square unit.|48;36|The maximum 36 occurs at x = y = 6.
M Match positive products to minimum sums.|4:4;9:6;16:8;25:10|The minimum sum is twice the square root of the product.
C Which statements hold for every positive pair x,y?|*x + y ≥ 2√(xy);*x/y + y/x ≥ 2;xy ≥ (x + y)²/4;x + y ≥ xy|Apply AM–GM to each pair. Equality requires x = y.
O Maximise a product of four positive numbers with sum 36.|Pair the four numbers;Bound each product by its squared pair mean;Equalise the two pair sums at 18;Set all four numbers to 9|The product is at most 9⁴.`,["Build the square", "Almost equal", "Area loss", "A symmetric pair", "The sharp bound", "The least sum", "When AM–GM applies", "Four factors"]);
