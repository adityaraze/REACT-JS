import { useState } from "react";
import "./App.css";

function App() {
  const [value,setValue] = useState(0);

  function decHandler(){
    setValue(value-1);
  }
  function incHandler(){
    setValue(value+1);
  }
  function resetHandler(){
    setValue(0);
  }

  return (
    <div className="w-[100vw] h-[100vh] bg-[#344151] flex flex-col items-center justify-center">
    <h1 className="text-white text-[40px] mb-5 font-bold">Counter Project</h1>
      <div className="flex flex-col items-center justify-center bg-gray-900 p-5 border-[2px] border-white rounded-md">
        <div className="text-white text-2xl">Increment & Decrement</div>
        <div className="flex bg-white flex-row gap-10 items-center justify-evenly  m-5 text-lg">
          <button 
          onClick={decHandler}
          className="border-[3px] border-r-black px-5 py-2 text-xl font-bold text-[30px]">
            -
          </button>
          <div className="font-bold text-[30px]">{value}</div>
          <button 
          onClick={incHandler}
          className="border-[3px] border-l-black px-5 py-2 text-xl font-bold text-[30px]">
            +
          </button>
        </div>
        <button
        onClick={resetHandler}
         className="bg-sky-600 text-white flex items-center justify-center px-5 py-2">
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;
