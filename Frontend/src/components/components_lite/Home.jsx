import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import Navbar from "./Navbar";
import Header from "./Header";
import Categories from "./Categories";
import LatestJobs from "./LatestJobs";
import Footer from "./Footer";
import useGetAllJobs from "@/hooks/useGetAllJobs";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { loading, error } = useGetAllJobs(); // Trigger data fetch
  const jobs = useSelector((state) => state.jobs.allJobs); // Access Redux state

  console.log("Jobs in Component:", { loading, error, jobs }); // Log to check state
  const { user } = useSelector((store) => store.auth);
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === "Recruiter") {
      navigate("/admin/companies");
    }
  }, []);

  return (
    <div>
      <Navbar />
      <Header />
      <Categories />
      {loading && (
        <div className="flex items-center justify-center h-64">
           <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#6A38C2]"></div>
        </div>
      )}
      {error === "Please login to view jobs" ? (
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
      ) : error ? (
        <div className="max-w-7xl mx-auto my-20 text-center">
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
            <strong className="font-bold">Error: </strong>
            <span className="block sm:inline">{error}</span>
          </div>
        </div>
      ) : null}
      {!loading && !error && <LatestJobs jobs={jobs} />}
      <Footer />
    </div>
  );
};

export default Home;
