import { FcLike } from "react-icons/fc";
import { FaComment } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { BsThreeDotsVertical } from "react-icons/bs";





const ContentCard = () => {
    return (

        <div className=" bg-white flex flex-col mt-10 items-center justify-center ">
            <div className="flex flex-col p-4 gap-4 rounded-lg hover:bg-gray-300">
                <div className="flex justify-between items-center">
                    <div className="flex justify-center items-center text-2xl gap-4">
                        <div className="text-5xl">
                            <FaUserCircle />
                        </div>
                        <p>ProfileName</p>
                    </div>
                    <div className="flex items-center justify-center text-2xl ">
                        <BsThreeDotsVertical />
                    </div>
                </div>
                <div className="w-175 h-135 flex ">
                    <div className="relative w-full aspect-square overflow-hidden rounded-lg bg-mauve-800">
                        <img src="photo.jpg" alt="" className="absolute inset-0 h-full w-full object-cover blur-2xl brightness-50 scale-110 " />
                        <img src="photo.jps" alt="" className="absolute inset-0 h-full w-full object-contain" />
                        <div className="absolute bottom-0 text-white">
                            <p>BookName</p>
                            <p>Tags</p>
                        </div>
                    </div>
                </div>
                <div className="rounded-lg flex gap-4">
                    <div className="text-2xl flex gap-2 justify-center items-center">
                        <FcLike />
                        <p>157</p>    
                    </div>
                    <div className="text-2xl flex gap-2 justify-center items-center">
                        <FaComment />
                        <p>15</p>    
                    </div>
                </div>
            </div>
        </div>

    )
}

export default ContentCard