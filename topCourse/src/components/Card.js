import { FcLike } from "react-icons/fc";
import { FcLikePlaceholder } from "react-icons/fc";
import { toast } from "react-toastify";
function Card(props) {
  const course = props.course;
  let likedCourses = props.likedCourses
  let setLikedCourses = props.setLikedCourses;
function clickHandler() {
    if (likedCourses.includes(course.id)) {
        setLikedCourses((prev) => prev.filter(((cid) => cid !== course.id)));
        toast.error("Unliked Successfully");
    } else {
        if (likedCourses.length === 0) {
            setLikedCourses([course.id]);
        } else {
            setLikedCourses((prev) => [...prev, course.id]);
        }
        toast.success("Liked Successfully");
    }
}
  return (
    <div className="w-[300px] bg-bgDark bg-opacity-80 rounded-md overflow-x-hidden">
      <div className="relative">
        <img src={course.image.url} />
        <div className="w-[40px] h-[40px] bg-white rounded-full absolute bottom-[-15px] right-3 flex items-center justify-center">
          <button
          onClick={clickHandler}
          >
            {likedCourses.includes(course.id) ? <FcLike fontSize={30}/> : <FcLikePlaceholder fontSize={30}/>}
          </button>
        </div>
      </div>

      <div className="p-4">
        <p className="text-white font-semiold text-lg leading-">{course.title}</p>
        <p className="mt-2 text-white">
          {
            course.description.length > 100 ? (course.description.substr(0,100)) + "..." :(course.description)
          }
        </p>
      </div>
    </div>
  );
}
export default Card;
