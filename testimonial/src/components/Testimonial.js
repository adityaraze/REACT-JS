import { useState } from "react";
import reviews from "../data";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
const Testimonial = () => {
  const [idx, setIdx] = useState(0);
  const testmonialData = reviews[idx];
  function incIndex() {
    if (idx + 1 == reviews.length) {
      setIdx(0);
    } else {
      setIdx(idx + 1);
    }
  }
  function decIndex() {
    if (idx == 0) {
      setIdx(reviews.length - 1);
    } else {
      setIdx(idx - 1);
    }
  }
  function surpriseHandler() {
    let ans = Math.floor(Math.random() * reviews.length);
    setIdx(ans);
  }
  return (
    <div className="w-[85vw] md:w-[700px] bg-white flex flex-col justify-center items-center mt-10 p-10 transition-all duration-200 hover:shadow-xl hover:shadow-black rounded-md">
      <div className="flex flex-col md:relative">
        <div className="absolute top-[-7rem] z-[10] mx-auto">
          <img
            src={testmonialData?.image}
            className="aspect-square rounded-full w-[140px] h-[140px] z-25"
          />
          <div className="h-[140px] w-[140px] bg-violet-500 rounded-full absolute top-[-6px] z-[-20] left-[10px]"></div>
        </div>
        <div className="text-center mt-7">
          <p className="font-bold text-2xl capitalize">
            {testmonialData?.name}
          </p>
        </div>
        <div className="text-center mt-7">
          <p className="text-violet-300 text-sm uppercase">
            {testmonialData?.job}
          </p>
        </div>
        <div className="text-violet-400 mx-auto mt-5">
          <FaQuoteLeft />
        </div>
        <div className="text-center mt-4 text-slate-600 ">
          {testmonialData?.text}
        </div>
        <div className="text-violet-400 mx-auto mt-5">
          <FaQuoteRight />
        </div>
      </div>
        <div className="flex text-3xl mt-5 gap-3 text-violet-400 font-bold mx-auto">
          <button
            onClick={incIndex}
            className="cursor-pointer hover:text-violet-600"
          >
            <FiChevronLeft />
          </button>
          <button
            onClick={decIndex}
            className="cursor-pointer hover:text-violet-600"
          >
            <FiChevronRight />
          </button>
        </div>
        <div className="mt-2">
          <button
            className="bg-violet-400 hover:bg-violet-600 transition-all duration-200 cursor-pointer px-10 py-2 rounded-md font-bold text-white text-lg"
            onClick={surpriseHandler}
          >
            Surprise Me
          </button>
        </div>
    </div>
  );
};

export default Testimonial;
