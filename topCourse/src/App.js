import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Cards from "./components/Cards";
import Filter from "./components/Filter";
import { filterData, apiUrl } from "./data";
import { toast } from "react-toastify";
import Spinner from "./components/Spinner";
const App = () => {
  const [courseData, setCourseData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("All");
  function setTabHandler(tabb) {
    setTab(tabb);
    console.log("Current Tab = ", tabb);
  }
  async function fetchData() {
    try {
      setLoading(true);
      const res = await fetch(apiUrl);
      const formattedData = await res.json();
      setCourseData(formattedData?.data);
      toast.success("Data Loaded Successfully");
    } catch (e) {
      console.log("Error in api call for data");
      toast.error("Error in api call for data");
    }
    setLoading(false);
  }

  useEffect(() => {
    if (courseData) {
      console.log("courseData updated = ", courseData);
    }
  }, [courseData]);

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className=" bg-bgDark2 w-[100vw] flex flex-col min-h-screen ">
      <div>
        <Navbar />
      </div>
      <div className="bg-bgDark2">

        <div className="flex flex-wrap mx-auto w-11/12 max-w-[1200px] justify-center items-center min-h-[50vh]">
          {loading ? (
            <div className="flex justify-center items-center h-screen w-full">
              <Spinner />
            </div>
          ) : (
            <>
          <Filter
            filterData={filterData}
            setTabHandler={setTabHandler}
            currentTab={tab}
          />
          <div className="flex flex-wrap mx-auto w-11/12 max-w-[1200px] justify-center min-h-[50vh]">
            <Cards courseData={courseData} currentTab={tab} />
          </div>
        </>
          )}
        </div>
      </div>
    </div>
  );
};

export default App;
