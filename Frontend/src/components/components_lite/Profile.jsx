import React, { useState } from "react";
import Navbar from "./Navbar";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Contact, Mail, Pen } from "lucide-react";
import { Badge } from "../ui/badge";
import AppliedJob from "./AppliedJob";
import EditProfileModal from "./EditProfileModal";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "@/hooks/useGetAllAppliedJobs";

 
const isResume = true;
const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.auth);
  return (
    <div>
      <Navbar />

      <div className="max-w-4xl mx-auto bg-white border border-gray-100 rounded-2xl my-5 p-8 shadow-lg hover:shadow-2xl hover:border-purple-100 transition-all duration-300">
        <div className="flex justify-between">
          <div className="flex items-center gap-5">
            <Avatar className="cursor-pointer h-24 w-24 border-4 border-white shadow-md">
              <AvatarImage
                src={user?.profile?.profilePhoto}
                alt="@shadcn"
              />
            </Avatar>
            <div>
              <h1 className="font-bold text-2xl text-gray-900">{user?.fullname}</h1>
              <p className="text-gray-600 mt-1">{user?.profile?.bio}</p>
            </div>
          </div>
          <Button
            onClick={() => setOpen(true)}
            className="text-right border-gray-300 hover:bg-gray-50"
            variant="outline"
            size="icon"
          >
            <Pen className="h-4 w-4" />
          </Button>
        </div>
        <div className="my-5 space-y-3">
          <div className="flex items-center gap-3 text-gray-700">
            <Mail className="h-5 w-5 text-[#6A38C2]" />
            <span>
              <a href={`mailto:${user?.email}`} className="hover:text-[#6A38C2] transition-colors">{user?.email}</a>
            </span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <Contact className="h-5 w-5 text-[#6A38C2]" />
            <span>
              <a href={`tel:${user?.phoneNumber}`} className="hover:text-[#6A38C2] transition-colors">{user?.phoneNumber}</a>
            </span>
          </div>
        </div>

        <div>
          <div className="my-5">
            <h1 className="font-bold text-lg mb-3">Skills</h1>
            <div className="flex items-center gap-2 flex-wrap">
              {user?.profile?.skills.length !== 0 ? (
                user?.profile?.skills.map((item, index) => (
                  <Badge key={index} className="bg-[#6A38C2] hover:bg-[#5b30a6] text-white px-3 py-1 text-sm font-medium">{item}</Badge>
                ))
              ) : (
                <span className="text-gray-500 italic">NA</span>
              )}
            </div>
          </div>
        </div>

        <div>
          <div className="grid w-full max-w-sm items-center gap-1.5">
            <label className="text-md font-bold text-gray-800">Resume</label>
            <div>
              {isResume ? (
                <a
                  target="_blank"
                  href={user?.profile?.resume}
                  className="text-[#6A38C2] hover:underline cursor-pointer font-medium flex items-center gap-2"
                >
                  Download Resume
                  <span className="text-gray-500 text-sm font-normal">({user?.profile?.resumeOriginalName})</span>
                </a>
              ) : (
                <span className="text-gray-500 italic">No Resume Found</span>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl pb-10">
        <h1 className="text-xl my-5 font-bold text-gray-900 border-b pb-2 border-gray-200">Applied Jobs</h1>

        {/* Add Application Table */}
        <AppliedJob />
      </div>
      <EditProfileModal open={open} setOpen={setOpen} />
    </div>
  );
};

export default Profile;
