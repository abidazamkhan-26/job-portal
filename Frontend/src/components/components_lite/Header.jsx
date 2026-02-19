import React, { useState } from "react";
import { Button } from "../ui/button";
import { Search } from "lucide-react";
import { PiBuildingOfficeBold } from "react-icons/pi";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchjobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };
  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 py-20">
      <div className="text-center">
        <div className="flex flex-col gap-5 my-10">
          <span className="px-4 mx-auto flex justify-center items-center py-2 gap-2 rounded-full bg-white shadow-md text-[#F83002] font-semibold border border-gray-100">
            <span className="text-[#F83002]">
              <PiBuildingOfficeBold />
            </span>
            No.1 Job Hunt Website
          </span>

          <h2 className="text-6xl font-extrabold text-gray-900 leading-tight">
            Search, Apply & <br />
            Get Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A38C2] to-[#F83002]">Dream Job</span>
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Start your hunt for the best, life-changing career opportunities
            from here in your selected areas conveniently and get hired quickly.
          </p>
          <div className="flex w-[40%] shadow-xl border border-gray-200 pl-3 rounded-full items-center gap-4 mx-auto bg-white hover:shadow-2xl transition-all duration-300">
            <input
              type="text"
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Find Your Dream Job"
              className="outline-none border-none w-full bg-transparent py-3 px-2 text-lg"
            />
            <Button onClick={searchjobHandler} className="rounded-r-full bg-[#6A38C2] hover:bg-[#5b30a6] h-full py-6 px-6 transition-colors">
              <Search className="h-6 w-6 text-white" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
