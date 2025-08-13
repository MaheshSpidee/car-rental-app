import React from "react"; 

const Contact = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-center min-h-screen bg-gradient-to-r from-gray-100 to-blue-100 p-8">
      {/* Left Section */}
      <div className="md:w-1/2 p-8">
        <h3 className="text-sm font-semibold text-gray-500">CONTACT US</h3>
        <h1 className="text-4xl font-bold text-gray-900 mt-2">
          Let's talk about your problem.
        </h1>
        <div className="mt-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-blue-500 text-xl">📍</span>
            <div>
              <p className="font-semibold text-gray-700">Our Location</p>
              <p className="text-gray-600">401 happyhomes, 24th Floor, Hyderabad, India</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-blue-500 text-xl">✉️</span>
            <div>
              <p className="font-semibold text-gray-700">How Can We Help?</p>
              <p className="text-gray-600">info@drivemycars.com</p>
              <p className="text-gray-600">contact@drivemycars.com</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right Section */}
      <div className="md:w-1/2 bg-white p-8 shadow-lg rounded-lg">
        <div className="flex justify-center items-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Send us a Message</h2>
        </div>
        <form className="space-y-4">
          <div>
            <label className="text-gray-700 font-semibold">Full Name*</label>
            <input type="text" placeholder="mahesh" className="w-full p-2 mt-1 border rounded-md focus:ring focus:ring-blue-300 outline-none" />
          </div>
          <div>
            <label className="text-gray-700 font-semibold">Email*</label>
            <input type="email" placeholder="email@yourmail.com" className="w-full p-2 mt-1 border rounded-md focus:ring focus:ring-blue-300 outline-none" />
          </div>
          <div>
            <label className="text-gray-700 font-semibold">Phone*</label>
            <input type="tel" placeholder="+91" className="w-full p-2 mt-1 border rounded-md focus:ring focus:ring-blue-300 outline-none" />
          </div>
          <div>
            <label className="text-gray-700 font-semibold">Message*</label>
            <textarea placeholder="Type your message here" className="w-full p-2 mt-1 border rounded-md focus:ring focus:ring-blue-300 outline-none"></textarea>
          </div>
          <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
