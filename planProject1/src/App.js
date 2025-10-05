import data from "./data";
import Card from "./components/Card";
import { useState } from "react";
const App = () => {
  const [tours, setTours] = useState(data);

  function removeTour(id) {
    const updatedTour = tours.filter((tour) => tour.id !== id);
    setTours(updatedTour);
  }

  return (
    <div className="w-[100vw] min-h-screen flex flex-col items-center justify-center">
      <div className="m-3 text-[40px] font-bold border-[10px] border-dashed border-blue-800 p-3 rounded-md">Plan With Aditya</div>
      {tours.length === 0 ? (
        <button 
        className="bg-gray-300 flex items-center justify-center px-10 text-[30px] font-semibold rounded-md border-[2px] border-black mt-10 "
        onClick={()=>setTours(data)}>Refresh</button>
      ) : (
        <div className="flex flex-wrap justify-center">
          {tours.map((tour) => {
            return (
              <Card
                name={tour.name}
                info={tour.info}
                img={tour.image}
                price={tour.price}
                id={tour.id}
                removeTour={removeTour}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};

export default App;
