function App(){

  //result state
  let result = ""

  //function overloading
  function add(a: number, b: number):number;
  function add(a: string, b:string): string;

  function add(a: any, b:any):any{
    return a+b;
  }

  //button fucntion 
  function handleAdd(){
    const input1 = (document.getElementById("input1")as HTMLInputElement).value;
    const input2 = (document.getElementById("input2")as HTMLInputElement).value;

    //convert to number
    const num1= Number(input1);
    const num2 = Number(input2);

    //res div
    const output = document.getElementById("result");
     // check numbers
    if (!isNaN(num1) && !isNaN(num2)) {

      result = add(num1, num2).toString();
    }
    else {

      result = add(input1, input2);

    }

    // display result
    if (output) {
      output.innerHTML = "Result: " + result;
    }

  }

return(
  <>
  <input id="input1" type="text" placeholder="EnterYour Number"/>
  <input id="input2" type="text" placeholder="Enter your string"/>

  <button onClick={handleAdd}>Add</button>

  <h2 id="result" ></h2>
  </>
)


}
export default App


