import React, { useEffect, useState } from "react";
import Navbar from "./Navbar";
import FilterCard from "./Filtercard";
import Job1 from "./Job1";
import { useSelector } from "react-redux";
import { motion } from "framer-motion";
import useGetAllJobs from "@/hooks/useGetAllJobs";

const Jobs = () => {
  const { loading, error } = useGetAllJobs();
  const { allJobs, searchedQuery } = useSelector((store) => store.job);
  const [filterJobs, setFilterJobs] = useState(allJobs);

  useEffect(() => {
    // If no search query is provided, reset to all jobs
    //     if (searchedQuery)
    if (!searchedQuery || searchedQuery.trim() === "") {
      setFilterJobs(allJobs);
      return;
    }

    // Filter based on the searched query across various fields (title, description, etc.)
    const filteredJobs = allJobs.filter((job) => {
      const query = searchedQuery.toLowerCase();
      return (
        job.title?.toLowerCase().includes(query) ||
        job.description?.toLowerCase().includes(query) ||
        job.location?.toLowerCase().includes(query) ||
        job.experience?.toLowerCase().includes(query) ||
        job.salary?.toLowerCase().includes(query)
      );
    });

    setFilterJobs(filteredJobs);
  }, [allJobs, searchedQuery]);

  return (
    <div>
      <Navbar />
      <div className="max-w-7xl mx-auto mt-5">
        <div className="flex gap-5">
          <div className="w-1/5">
            <FilterCard />
          </div>

          {error ? (
            <div className="flex-1 text-center my-20">
              <p className="text-xl text-gray-700 mb-4">{error}</p>
              {error === "Please login to view jobs" && (
               <div className="max-w-4xl mx-auto my-20 p-8 text-center bg-white rounded-2xl shadow-xl border border-purple-100 transform hover:scale-[1.02] transition-transform duration-300">
          <div className="bg-purple-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#6A38C2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Unlock Your Career Potential</h2>
          <p className="text-gray-600 text-lg mb-8 max-w-lg mx-auto">
            Join thousands of professionals finding their dream jobs. Sign in to view exclusive job listings tailored just for you.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="/login"
              className="px-8 py-3 bg-[#6A38C2] hover:bg-[#5b30a6] text-white font-semibold rounded-full shadow-lg shadow-purple-200 transition-all duration-300 transform hover:-translate-y-1"
            >
              Login Now
            </a>
            <a
              href="/register"
              className="px-8 py-3 bg-white border-2 border-[#6A38C2] text-[#6A38C2] hover:bg-purple-50 font-semibold rounded-full transition-all duration-300"
            >
              Create Account
            </a>
          </div>
        </div>
              )}
            </div>
          ) : filterJobs.length <= 0 ? (
            <span>Job not found</span>
          ) : (
            <div className="flex-1 h-[88vh] overflow-y-auto pb-5">
              <div className="grid grid-cols-3 gap-4">
                {filterJobs.map((job) => (
                  <motion.div
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -100 }}
                    transition={{ duration: 0.4 }}
                    key={job.id}
                  >
                    <Job1 job={job} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
