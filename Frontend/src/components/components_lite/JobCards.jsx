import React from "react";
import { Badge } from "../ui/badge";
import { useNavigate } from "react-router-dom";


const JobCards = ({job}) => {
  console.log(job);
  const navigate = useNavigate();
 
  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="p-6 rounded-xl shadow-md bg-white border border-gray-100 cursor-pointer hover:shadow-2xl hover:border-purple-100 hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold text-gray-800 line-clamp-1">{job.name}</h1>
        <p className="text-sm text-gray-500 font-medium">India</p>
      </div>
      
      <div className="mb-6">
        <h2 className="font-bold text-xl text-gray-900 mb-2 line-clamp-1">{job.title}</h2>
        <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
          {job.description}
        </p>
      </div>
      
      <div className="flex flex-wrap gap-2 items-center mt-4">
        <Badge className="bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-100" variant="secondary">
          {job.position} Openings
        </Badge>
        <Badge className="bg-orange-50 text-[#FA4F09] hover:bg-orange-100 border border-orange-100" variant="secondary">
          {job.salary} LPA
        </Badge>
        <Badge className="bg-purple-50 text-[#6B3AC2] hover:bg-purple-100 border border-purple-100" variant="secondary">
          {job.location}
        </Badge>
        <Badge className="bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-100" variant="secondary">
          {job.jobType}
        </Badge>
      </div>
    </div>
  );
};

export default JobCards;
