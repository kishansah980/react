function App(){

enum SeatType{
  Regular, 
  Premium,
  VIP
}
type Ticket = [string, number, SeatType, number];

function calculateDiscount(ticket: Ticket): number{

  //og price
  let finalPrice = ticket[3];
  // premium price
  if(ticket[2] === SeatType.Premium){
    finalPrice = finalPrice-(finalPrice*0.10);
  }
  //vip disc
  else if (ticket[2] === SeatType.VIP){
    finalPrice = finalPrice - (finalPrice * 0.20);
  }
  return finalPrice;
  }

let ticket1: Ticket =[
  "PK",
  120120,
  SeatType.VIP,
  123456

]
console.log("Final Price:", calculateDiscount(ticket1));



  return(
    <h3>Console</h3>
  )
}
export default App