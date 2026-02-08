/**
 * chair---> 3ft
 * tabile--->10ft
 * bed --->50cft
*/
function woodQuantity(chairQuantity, tableQuantity, bedQuantity){
    const perChiarWood = 3;  // multiply korar jonno number nichi.string nile gun e problem
   const perTableWood = 3;
   const perBedWood = 50;
  const ChairTtotalWood = chairQuantity * perChiarWood; //ami koita chair banate chaschi
  const tabileTotalWood = tableQuantity * perTableWood;
  const bedTotalWood = bedQuantity * perBedWood;
  const totalWood = ChairTtotalWood + tabileTotalWood + bedTotalWood; //sob gulor jonno koto gulo lagbe
  return totalWood;
}
const wood = woodQuantity(1, 2, 4);
console.log('wood needed', wood);

/**
 * shirt price ---> 500
 * pant price ---> 300 
 * shoe price ---> 900
 * 
*/