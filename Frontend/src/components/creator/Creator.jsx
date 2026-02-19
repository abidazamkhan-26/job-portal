import React from 'react'
import Navbar from '../components_lite/Navbar'
import Footer from '../components_lite/Footer'
import { Rocket, Code, Heart } from 'lucide-react'
import { Button } from '../ui/button'

const Creator = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-gradient-to-b from-purple-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1 mb-4 text-sm font-semibold tracking-wider text-[#6A38C2] uppercase bg-purple-100 rounded-full">
            Our Story
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Building the Future of <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6A38C2] to-[#F83002]">
              Career Connections
            </span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-600">
            We're a team of passionate developers and creators dedicated to bridging the gap between talent and opportunity.
          </p>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
            <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-6 text-[#6A38C2]">
                <Rocket size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h3>
              <p className="text-gray-600">
                To empower professionals to achieve their career goals through a seamless and intelligent job search platform.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto bg-orange-100 rounded-full flex items-center justify-center mb-6 text-[#F83002]">
                <Code size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Technology</h3>
              <p className="text-gray-600">
                Leveraging the latest MERN stack technologies to deliver a fast, responsive, and secure experience.
              </p>
            </div>
            <div className="p-8 rounded-2xl bg-white border border-gray-100 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="w-16 h-16 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-6 text-blue-600">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Our Values</h3>
              <p className="text-gray-600">
                We believe in transparency, innovation, and putting the user first in everything we build.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to join our journey?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Whether you're looking for a job or hiring talent, we're here to help you succeed.
          </p>
          <div className="flex justify-center gap-4">
            <Button className="bg-[#6A38C2] hover:bg-[#5b30a6] text-white px-8 py-6 text-lg rounded-full">
              Get Started
            </Button>
            <Button variant="outline" className="border-[#6A38C2] text-[#6A38C2] hover:bg-purple-50 px-8 py-6 text-lg rounded-full">
              Contact Us
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}

export default Creator