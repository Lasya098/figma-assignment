import {
  Search,
  CircleUserRound,
  Menu,
} from "lucide-react";

const Header = () => {
  return (
    <header className="bg-white border-b px-6 py-4 flex items-center justify-between">

      {/* Search Bar */}
      <div className="flex items-center gap-3 border border-gray-200 rounded-md px-3 py-2 w-[320px]">

        <Search
          size={18}
          className="text-gray-400"
        />

        <input
          type="text"
          placeholder="Find influencers to collaborate with"
          className="outline-none text-sm w-full"
        />

      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">

        {/* Upgrade Button */}
        <button className="bg-yellow-400 px-4 py-2 rounded-md text-sm font-medium hover:bg-yellow-500 transition-all">

          Upgrade

        </button>

        {/* Create Campaign */}
        <button className="bg-blue-500 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-600 transition-all">

          + Create Campaign

        </button>

        {/* Account Icon */}
        <CircleUserRound
          size={24}
          className="text-gray-600 cursor-pointer"
        />

        {/* Menu Icon */}
        <Menu
          size={22}
          className="text-gray-600 cursor-pointer"
        />

      </div>

    </header>
  );
};

export default Header;