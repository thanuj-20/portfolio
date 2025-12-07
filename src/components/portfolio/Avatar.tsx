import { profile } from "@/data/profile";
import profileImg from "@/assets/thanuj.jpg";

export const Avatar = () => {
  return (
    <div className="relative">
      {/* Outer ring - static, no animation. Only blue outline retained on inner image. */}
      <div className="relative sm:w-52 sm:h-52 md:w-64 md:h-64 lg:w-72 lg:h-72 rounded-full p-1">
        {/* Inner container */}
        <div className="w-full h-full rounded-full bg-background p-2">
          {/* Avatar image container */}
          <div className="w-full h-full rounded-full overflow-hidden flex items-center justify-center">
            <img
              src={profileImg}
              alt="Thanuj Reddy"
              className="w-full h-full rounded-full object-cover border-2 border-[#1B9CFF]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
