import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Button } from "../ui/button";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";
 

 
const Category = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Mern Developer",
  "Data Scientist",
  "DevOps Engineer",
  "Machine Learning Engineer",
  "Artificial Intelligence Engineer",
  "Cybersecurity Engineer",
  "Product Manager",
  "UX/UI Designer",
  "Graphics Engineer",
  "Graphics Designer",
  "Video Editor",
];


const Categories = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const searchjobHandler = (query) => {
      dispatch(setSearchedQuery(query));
      navigate("/browse");
  }
  return (
    <div className="w-full py-16 bg-gradient-to-b from-white to-purple-50">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold mb-4">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#6A38C2] to-[#F83002]">
            Popular Categories
          </span>
        </h1>
        <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">
          Explore our extensive job market and find the perfect role that matches your skills.
        </p>
      </div>
      <Carousel className="w-full max-w-4xl mx-auto px-4 md:px-0">
        <CarouselContent className="-ml-4">
          {Category.map((category, index) => {
            return (
              <CarouselItem key={index} className="pl-4 md:basis-1/3 lg:basis-1/4">
                <Button 
                  onClick={() => searchjobHandler(category)} 
                  variant="outline" 
                  className="w-full h-16 rounded-xl border-gray-200 bg-white shadow-sm hover:shadow-lg hover:border-[#6A38C2] hover:text-[#6A38C2] hover:bg-purple-50 transition-all duration-300 text-md font-semibold group"
                >
                  <span className="group-hover:scale-105 transition-transform duration-200">{category}</span>
                </Button>
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex -left-12 border-[#6A38C2] text-[#6A38C2] hover:bg-[#6A38C2] hover:text-white" />
        <CarouselNext className="hidden md:flex -right-12 border-[#6A38C2] text-[#6A38C2] hover:bg-[#6A38C2] hover:text-white" />
      </Carousel>
    </div>
  );
};

export default Categories;
