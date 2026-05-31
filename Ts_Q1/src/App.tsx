function App() {


enum BookStatus{
  Available,
  CheckedOut, 
  Reserved
}

//tuple
type Book = [string, string, number, BookStatus];


// Implement a function borrowBook that:
// Takes a Book tuple.
// Changes the status from Available to CheckedOut if it’s available.
// Prevents borrowing if the book is Reserved or CheckedOut.
// Returns an appropriate message.

function borrowBook(book : Book): string{
  
  //status is at index 3
  if(book[3] === BookStatus.Available){

    //change status
    book[3] = BookStatus.CheckedOut;

    return "Book borrowed successfully";
  }

  else if (book[3] === BookStatus.CheckedOut){
    return "Book is already checked out";
  }

  else{
    return "Book is reserved and cannot be borrowed";
  }
}


//sample book
let book1: Book = [
  "Harry Potter",
  "Math",
  12345,
  BookStatus.Available
]


console.log(borrowBook(book1));
console.log(book1);






  return (
    <h1>Check Console</h1>
  );
}
export default App;