registerLesson(81,(()=>{
const standard=[['Damaged %',0,100,1],['Detection %',0,100,1],['False alarm %',0,100,1]],settings=Array.from({length:8},()=>standard);
const calc=([p,s,f],twice)=>{let d=p*100,g=10000-d,a=d*(s/100)**(twice?2:1),b=g*(f/100)**(twice?2:1);return [d,g,a,b]};
function render(i,j,v){
 const {P,T,R,A,G,I,F,f,add,line,label,finish}=sketch(),twice=i===5,[d,g,a,b]=calc(v,twice),total=a+b,prob=total?a/total:null,
 rect=(x,y,w,h,col)=>add('<rect x="'+x+'" y="'+y+'" width="'+Math.max(0,w)+'" height="'+h+'" fill="'+col+'"/>');
 label(280,25,'10,000 parcels  ·  expected counts',I,18);
 rect(30,44,500,20,G);rect(30,44,d/20,20,P);
 label(30,89,'Damaged '+d,P,16,'start');label(530,89,'Intact '+g,I,16,'end');
 let action=twice?'Two flags':'Flagged';
 label(308,128,action,I,15);label(466,128,twice?'Other':'Clear',I,15);
 for(let [r,name,yes,no,col] of [[0,'Damaged',a,d-a,T],[1,'Intact',b,g-b,R]]){
 let y=142+r*48;rect(30,y,500,41,G);label(43,y+26,name,I,16,'start');label(308,y+26,f(yes),col,18);label(466,y+26,f(no),I,18)
 }
 label(280,262,twice?'Among parcels flagged twice':'Among all flagged parcels',I,17);
 rect(30,275,500,22,total?R:G);if(total)rect(30,275,500*prob,22,T);
 label(280,326,total?f(a)+' out of '+f(total)+' are damaged':'No flags · conditional probability undefined',I,16);
 if(i===7){
 const loss=5*(d-a)+b;
 label(280,345,'Loss at 5 points per miss = '+f(loss),I,14)
 }
 let eq='P(damage given '+(twice?'two flags':'a flag')+') '+(total?'≈ '+f(100*prob)+'%':'is undefined');
 finish(eq,twice?'Two scans are independent once the true condition is known. Counts are expectations and may be fractional.':'The detection rate applies only to damaged parcels. The false alarm rate applies only to intact parcels.',[[T,'True alerts'],[R,'False alarms']],'Change one percentage at a time. The lower bar uses only the selected alerts.')
}
return investigation(`Prior|Set the starting population|Before scanning|A warehouse checks 10,000 parcels. Before scanning, a randomly selected parcel has a known chance of being damaged. This starting probability is called the prior.
20,90,5|Keep detection at 90% and false alarms at 5%. Choose the damaged percentage that gives 500 damaged parcels.|@5,90,5|Divide 500 by 10,000 and convert to a percentage.|The prior is 5%. The remaining 9,500 parcels are intact.
10,90,5|With a 10% damage rate, how many parcels are intact?|9000|Find the complement of the damaged group.|90% of 10,000 is 9,000.
1,90,5|Which change doubles the number of damaged parcels from 100 to 200?|Double detection~*Raise the prior from 1% to 2%~Double the false alarm rate|The scanner cannot change a parcel’s condition.|The number of damaged parcels is set before the scan.
5,90,5|For every damaged parcel at a 5% prior, how many intact parcels are there on average?|19|Compare the two groups as a ratio.|9,500 divided by 500 is 19.
5,90,5|Suppose a second warehouse has twice as many parcels with the same percentages. What happens to the fraction of flagged parcels that are damaged?|It doubles~It halves~*It stays the same|Compare the scaling of the numerator and denominator.|Both expected counts double. Their ratio stays unchanged.
#Detection|Catch the damaged parcels|Conditional rates|Detection is the fraction of damaged parcels that the scanner flags. The denominator is the damaged group alone.
10,50,5|Keep damage at 10% and false alarms at 5%. Set detection to catch 800 damaged parcels.|@10,80,5|First find how many damaged parcels there are.|Of 1,000 damaged parcels, 800 must be flagged. That requires 80% detection.
10,80,5|With these settings, how many damaged parcels are missed?|200|Subtract true alerts from all damaged parcels.|1,000 − 800 = 200 are missed.
10,80,5|Which expression gives the detection rate?|*800/1,000~800/1,250~800/10,000|Start with the group known to be damaged.|The other denominators describe all alerts or all parcels.
10,80,5|What percentage of all parcels are both damaged and flagged?|8|Divide 800 by the whole population.|The joint probability is 0.10 × 0.80 = 0.08, or 8%.
10,100,5|Does perfect detection mean every flagged parcel is damaged?|Yes, always~*No, intact parcels can still be flagged~Only when all parcels are intact|Look at the red count.|Perfect detection prevents misses. It does not remove the 450 false alarms.
#Specificity|Cut the false alarms|The intact group|Specificity is the fraction of intact parcels correctly cleared. A false alarm is a flag on an intact parcel.
20,90,10|Keep damage at 20% and detection at 90%. Adjust the false alarm rate to produce 160 false alarms.|@20,90,2|There are 8,000 intact parcels.|160/8,000 = 0.02, so the setting is 2%.
20,90,2|What is the specificity as a percentage?|98|True clearances and false alarms exhaust the intact group.|100% − 2% = 98%.
20,90,2|How many intact parcels receive no flag?|7840|Subtract false alarms from 8,000.|There are 8,000 − 160 = 7,840 correct clearances.
20,90,2|If you halve the false alarm rate alone, which count stays unchanged?|False alarms~Total alerts~*True alerts|Detection and damage remain fixed.|True alerts still equal 2,000 × 0.9 = 1,800.
20,90,0|When no intact parcel can be flagged and at least one flag occurs, what percentage of flagged parcels are damaged?|100|Look only at the remaining flags.|There are no false alarms, so every flag is a true alert. This conclusion requires a non-empty flagged group.
#Bayes|Reverse the question|Update after a flag|A flag has arrived. We now restrict our attention to the flagged parcels. The updated probability of damage is called the posterior.
10,90,5|Keep detection at 90% and false alarms at 5%. Set the damage percentage so that true alerts outnumber false alarms by exactly 18 to 1.|@50,90,5|The rate ratio is already 90/5 = 18. Start with equally sized groups.|Equal prior groups give 4,500 true alerts and 250 false alarms, a ratio of 18 to 1.
10,90,5|Return to a 10% prior. How many parcels are flagged in total?|1350|Include both true and false alerts.|900 true alerts plus 450 false alarms gives 1,350.
10,90,5|Given a flag, which fraction gives the probability of damage?|9/10~*2/3~1/10|Divide 900 by the total number of flags.|900/1,350 reduces to 2/3. The 90% rate answers the reverse question.
1,90,5|Now only 1% are damaged. Among 585 flagged parcels, how many are genuinely damaged?|90|Apply detection to the 100 damaged parcels.|90 are damaged and 495 are intact. Most flags are false alarms despite high detection.
1,90,5|Arrange the steps for updating a probability.|!Split parcels by their true condition;Apply the relevant flag rate to each group;Add both alert counts to get the new denominator;Divide true alerts by this denominator|Decide which group you know before applying each rate.|Bayes’ rule divides the joint probability of damage and a flag by the total probability of a flag.
#Odds|Find the tipping point|Evidence and odds|Odds compare the number of damaged parcels with the number of intact parcels. A flag multiplies the prior odds by the detection rate divided by the false alarm rate when both groups and both rates are positive.
30,90,10|Keep detection at 90% and false alarms at 10%. Find the prior that makes the flagged group evenly divided.|@10,90,10|Solve 0.9p = 0.1(1 − p) for a proportion p.|A 10% prior gives 900 true alerts and 900 false alarms.
10,90,10|What factor multiplies the prior odds after one flag?|9|Compare the two rates.|The likelihood ratio is 90/10 = 9.
20,80,20|At a prior of 20%, the odds are 1 to 4. A flag multiplies these odds by 4. What is the new probability as a percentage?|50|Equal odds correspond to equally likely groups.|The new odds are 1 to 1, so the posterior probability is 1/2.
25,40,40|If both groups have a 40% flag rate, what percentage of flagged parcels are damaged when the prior is 25%?|25|Neither group is more likely to be flagged.|The likelihood ratio is 1. The posterior equals the prior.
20,10,80|If detection is 10% but false alarms are 80%, what does a flag do to a 20% prior?|Raises it~Does nothing~*Lowers it|Which group produces flags more readily?|Flags are eight times as likely for intact parcels. A flag is evidence against damage.
#Repeat|Scan a second time|Two independent scans|Both scans use the same rates. Assume the outcomes are independent once we know whether the parcel is damaged. The selected group now requires two flags.
10,60,10|Keep damage at 10% and false alarms at 10%. Set detection so 810 damaged parcels receive two flags.|@10,90,10|Solve 1,000 times the square of the detection probability equal to 810.|A 90% detection rate gives 1,000 × 0.9² = 810.
10,90,10|How many intact parcels receive two flags?|90|Apply 10% twice to 9,000.|9,000 × 0.1² = 90.
10,90,10|What percentage of the twice-flagged group is damaged?|90|Divide 810 by the sum of both twice-flagged counts.|810/900 = 0.9, so the answer is 90%.
10,90,10|What factor multiplies the original odds after both flags?|81|Multiply the single-scan likelihood ratio twice.|Each flag contributes a factor of 9. Together they contribute 81.
10,90,10|Now drop the independence assumption. The diagram still shows independent scans, but suppose the second scanner simply copies the first result. Given the original flag and its copy, what percentage are damaged in this example?|90%~*50%~100%|A copy supplies no new evidence. Use one scan only.|One scan gives 900 true alerts and 900 false alarms. Repeating the same recorded flag does not change the result.
#Design|Design a better scanner|Reverse Bayes|A warehouse sets a target for the fraction of flagged parcels that must be damaged. Your job is to find settings that reach it.
10,90,8|With 10% damage and 90% detection, make exactly one in eleven alerts false.|@10,90,1|Each ten true alerts must be accompanied by one false alarm.|There must be 90 false alarms among 9,000 intact parcels. The required rate is 1%.
20,80,5|With these rates, how many true alerts are expected?|1600|Apply detection to 2,000.|2,000 × 0.8 = 1,600.
20,80,5|How many false alerts can we allow if at least 80% of flags must be true and true alerts stay at 1,600? Give the largest number.|400|Solve 1,600/(1,600 + F) ≥ 0.8.|The total must be at most 2,000. This leaves room for 400 false alerts.
20,80,5|What is the largest allowed false alarm percentage for those 8,000 intact parcels?|5|Divide the maximum false alert count by 8,000.|400/8,000 = 5%. Any larger rate pushes the posterior below 80%.
20,0,0|If both scanner rates are zero, what is the probability of damage given a flag?|0~20%~*Undefined|How many parcels are in the conditioning group?|No parcel can be flagged. The conditional probability has a zero denominator.
#Decision|Compare two policies|The cost of mistakes|A missed damaged parcel costs 5 points. A false alarm costs 1 point. With these costs, add five times the missed count to the false alarm count.
10,80,10|Keep damage at 10% and false alarms at 10%. Adjust detection until exactly 50 damaged parcels are missed.|@10,95,10|A total of 950 damaged parcels must be caught.|950 out of 1,000 means 95% detection.
10,95,10|Policy A detects 95% and falsely flags 10% at a 10% prior. What is its total loss?|1150|Add 5 × 50 and 900.|The misses cost 250 points. False alarms cost 900. The sum is 1,150.
10,80,1|Policy B detects 80% and falsely flags 1% at the same prior. What is its total loss?|1090|Calculate 200 misses and 90 false alarms.|The loss is 5 × 200 + 90 = 1,090 points.
10,80,1|Which policy wins under these costs and this prior?|A~*B~They tie|Choose the smaller loss.|B saves 60 points even though its detection rate is lower.
10,95,10|Keep the prior at 10%. If each miss costs c points, at what value of c do the policies tie?|5.4|Set 50c + 900 equal to 200c + 90.|Solving 150c = 810 gives c = 5.4. Above that cost, A wins because it misses fewer damaged parcels.`,
settings,render,`Changing scale|What if the sample is only 100 parcels?|Expected proportions remain the same. Actual counts can vary from sample to sample.
Reverse the question|Can detection alone tell us the chance of damage after a flag?|No. We also need the prior and the false alarm rate.
Precision|What if every parcel is damaged?|If any flag occurs it is genuine. There is no intact group from which to estimate specificity.
Negative evidence|With 10% damage, 90% detection and 5% false alarms, what fraction of clear parcels are damaged?|There are 100 misses and 8,550 correct clearances. The answer is 100/8,650 = 2/173.
Threshold|When is the posterior above one half for positive rates s and f?|Solve ps > (1 − p)f. This gives p > f/(s + f).
A third flag|With 10% prior, 90% detection and 10% false alarms, what are the odds after three conditionally independent flags?|Starting odds 1 to 9 become 81 to 1. The probability is 81/82.
Target q|For prior p, detection s and desired posterior q, how small must the false alarm rate be?|For 0 < p,q < 1 and s > 0 require f ≤ ps(1 − q)/(q(1 − p)).
A different prior|Would policy A win at 20% damage with a cost of 5?|A loses 500 + 800 = 1,300. B loses 2,000 + 80 = 2,080. A wins.`,'All populations are hypothetical. Fractional counts are expected values. Only the Repeat chapter assumes two conditionally independent scans.')
})());
// Interactive deck
if(typeof deck==="function")deck(81,`Y A shipment of 100 parcels has a 5% damage rate. Shade the damaged group.|100;5|Five damaged parcels form the prior group.
H Of 10 damaged items, eight trigger an alert. Put alerts on the left and misses on the right.|10;8|Detection is 80%. The remaining 20% are missed.
T False alerts for five batches of 100 intact items are shown. Mark batches with specificity at least 95%.|3,7,5,1,9;0,2,3;1|No more than five false alerts are allowed.
B Combine 90 true and 45 false alerts to build the denominator of the posterior probability.|135;90;45;10;80|The flagged group contains 135 items. Of these, two thirds are damaged.
M For a likelihood ratio of 4, connect each prior odds ratio to the updated odds as a fraction.|1 to 4:1/1;1 to 8:1/2;1 to 2:2/1;1 to 1:4/1|Multiply the prior odds by four before converting to a probability.
F Of 100 damaged items, 90% are caught by each of two independent scans. Compute how many receive both alerts by squaring the rate then multiplying by 100.|0.9;81;²;×100|Conditional independence gives 0.9² × 100 = 81.
I The prior is 10% and detection 90%. Mark false alarm percentages that make at least half of flagged items damaged.|0,1,5,9,10,11,15;0,1,2,3,4|False alerts cannot exceed 9% of the whole shipment. At most 10% of the intact group can trigger.
C Policy A misses 2 damaged parcels and raises 10 false alarms. B misses 5 and raises 1. False alarms cost 1. Select miss costs for which A is strictly cheaper.|*4;*5;*10;1;2;3|Solve 2c + 10 below 5c + 1. The break-even cost is 3.`,["The prior", "Detection and misses", "False alerts", "Update the denominator", "Change the odds", "Independent evidence", "Reverse the threshold", "A cost decision"]);
