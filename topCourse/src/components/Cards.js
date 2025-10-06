import { useState } from "react";
import Card from "./Card";

function Cards(props) {
  let courseData = props.courseData;
  let currentTab = props.currentTab;
  function getCourses() {
    if (currentTab == "All") {
      let allCourses = [];
      Object.values(courseData).forEach((array) => {
        array.forEach((data) => {
          allCourses.push(data);
        });
      });
      return allCourses;
    } else {
      return courseData[currentTab];
    }
  }

  const [likedCourses, setLikedCourses] = useState([]);

  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">
      {getCourses().map((course) => {
        return (
          <Card
            key={course.id}
            course={course}
            likedCourses={likedCourses}
            setLikedCourses={setLikedCourses}
          />
        );
      })}
    </div>
  );
}
export default Cards;
