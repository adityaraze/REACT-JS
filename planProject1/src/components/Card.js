import { useState } from "react";
function Card(props) {
  const id = props.id; 
  console.log("id ",id)
  const img = props.img;
  const info = props.info;
  const price = props.price;
  const name = props.name;
  const removeTour = props.removeTour;
  console.log("removeTour = ",removeTour)

  const [readMore, setReadMore] = useState(false);
  const description = readMore ? info : `${info.substring(0, 200)}...`;

  function readMoreHandler() {
    setReadMore(!readMore);
  }


  return (
    <div className=" scale-[0.9] flex flex-col items-center m-5 bg-gray-100 p-5 shadow-lg shadow-black rounded-2xl overflow-x-hidden w-80 h-90 hover:scale-[1] transition all duration 200 ">
      <img src={img} className="h-56 w-full object-cover"/>
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex flex-col justify-center items-left mb-2">
          <p className="text-xl text-green-500 font-bold">₹ {price}</p>
          <p className="text-gray-800 text-2xl font-extrabold"> {name}</p>
        </div>
        <div className="items-center">
          {description}
          <span 
          className={readMore ? "text-blue-500 cursor-pointer cursor-pointer font-medium ml-1" : "text-red-500 cursor-pointer cursor-pointer font-medium ml-1"}
          onClick={readMoreHandler}>
            {readMore ? "Show Less" : "Read More"}
          </span>
        </div>
      </div>
      <button
      className=" bg-red-200 text-black px-9 py-1 border broder-[2px] border-red-500 rounded-md font-medium "
      onClick={()=>removeTour(id)}
      >Not Interrested</button>
    </div>
  );
}

export default Card;
