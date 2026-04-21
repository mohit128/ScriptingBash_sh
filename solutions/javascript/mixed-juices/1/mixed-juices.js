// @ts-check
//
// The line above enables type checking for this file. Various IDEs interpret
// the @ts-check directive. It will give you helpful autocompletion when
// implementing this exercise.

/**
 * Determines how long it takes to prepare a certain juice.
 *
 * @param {string} name
 * @returns {number} time in minutes
 */
export function timeToMixJuice(name) {
  switch(name){
    case 'Pure Strawberry Joy':return 0.5;break;
    case 'Energizer':
    case 'Green Garden':return 1.5;break;
    case 'Tropical Island':return 3;break;
    case 'All or Nothing':return 5;break;
    default:return 2.5;
      break;
      
  }
  throw new Error('Please implement the timeToMixJuice function');
}

/**
 * Calculates the number of limes that need to be cut
 * to reach a certain supply.
 *
 * @param {number} wedgesNeeded
 * @param {string[]} limes
 * @returns {number} number of limes cut
 */
export function limesToCut(wedgesNeeded, limes) {
   let i=0,n=limes.length-1,sm=0,cnt=0,s,m,l;
  while(i<=n){
        s=0,l=0,m=0;
    switch(limes[i]){
      case 'small':s=6;break;
      case 'large':l=10;break;
      case 'medium':m=8;break;
    }
  sm+=s+m+l;
  cnt++;
  
  if(sm>wedgesNeeded){
    // return ;
    break;
  }
    i++;
}
  console.log(cnt);
  if(wedgesNeeded==0){
    return 0;}
  else{
    return cnt;
  }
  throw new Error('Please implement the limesToCut function');
}

/**
 * Determines which juices still need to be prepared after the end of the shift.
 *
 * @param {number} timeLeft
 * @param {string[]} orders
 * @returns {string[]} remaining orders after the time is up
 */
export function remainingOrders(timeLeft, orders) {
  let i=0,s=0;
  do{
   
     switch (orders[i]) {
      case 'Pure Strawberry Joy':
        timeLeft = timeLeft - 0.5;
        break;
      case 'Energizer':
      case 'Green Garden':
        timeLeft = timeLeft - 1.5;
        break;
      case 'Tropical Island':
        timeLeft = timeLeft - 3;
        break;
      case 'All or Nothing':
        timeLeft = timeLeft - 5;
        break;
      default:
        timeLeft = timeLeft - 2.5;
        break;
    }
    // s+=a+b+c+d;
    
    orders.shift()
    
  }while(timeLeft>0);
  console.log(orders)
  return orders;
  throw new Error('Please implement the remainingOrders function');
}
