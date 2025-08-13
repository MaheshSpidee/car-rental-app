import {
  FaSearch,
  FaCheckSquare,
  FaCreditCard,
  FaCar,
  FaArrowRight,
} from "react-icons/fa";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";

const HowItWorks = () => {
  return (
    <div className="flex flex-col items-center justify-center bg-white text-center py-10 px-4">
      <h2 className="text-sm text-gray-600">Simple 4 Easy steps</h2>
      <h1 className="text-2xl md:text-3xl font-bold text-red-500 my-2">
        See How it Works
      </h1>

      {/* Steps */}
      <div className="flex flex-row flex-wrap items-center justify-center gap-4 my-6">
        <div className="flex flex-col items-center">
          <FaSearch className="text-3xl sm:text-4xl" />
          <p className="mt-2 text-sm sm:text-base">Search</p>
        </div>
        <FaArrowRight className="text-red-500 text-xl" />
        <div className="flex flex-col items-center">
          <FaCheckSquare className="text-3xl sm:text-4xl" />
          <p className="mt-2 text-sm sm:text-base">Select</p>
        </div>
        <FaArrowRight className="text-red-500 text-xl" />
        <div className="flex flex-col items-center">
          <FaCreditCard className="text-3xl sm:text-4xl" />
          <p className="mt-2 text-sm sm:text-base">No Deposit</p>
        </div>
        <FaArrowRight className="text-red-500 text-xl" />
        <div className="flex flex-col items-center">
          <FaCar className="text-3xl sm:text-4xl" />
          <p className="mt-2 text-sm sm:text-base">Drive</p>
        </div>
      </div>

      {/* Testimonials */}
      <h2 className="text-xl md:text-2xl font-bold text-red-500 my-4 text-center">
        What They’re Talking About Drive My Car
      </h2>
      <div className="w-full max-w-4xl mx-auto">
        <Carousel
          showThumbs={false}
          showStatus={false}
          infiniteLoop
          autoPlay
          interval={3000}
          showArrows={true}
          swipeable={true}
          emulateTouch={true}
        >
          {[
            {
              img: "https://img.freepik.com/free-photo/smiley-businesswoman-posing-outdoors-with-arms-crossed-copy-space_23-2148767055.jpg",
              text: "Booked a car for a family trip which was very comfortable and in great condition",
              name: "Lavanya, Chennai",
            },
            {
              img: "https://media.istockphoto.com/id/1399565382/photo/young-happy-mixed-race-businessman-standing-with-his-arms-crossed-working-alone-in-an-office.jpg",
              text: "The process was smooth and hassle-free, would recommend to anyone!",
              name: "Ravi, Bangalore",
            },
            {
              img: "https://media.istockphoto.com/id/1163294201/photo/smiling-confident-businesswoman-posing-with-arms-folded.jpg",
              text: "Great experience and fantastic support from the team!",
              name: "Meena, Delhi",
            },
          ].map((testimonial, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row items-center justify-center gap-4 p-4"
            >
              <img
                src={testimonial.img}
                alt={testimonial.name}
                className="rounded-md w-40 h-40 object-cover"
              />
              <div className="text-left max-w-md">
                <p className="text-sm md:text-base">{testimonial.text}</p>
                <p className="text-gray-400 mt-2 text-sm">{testimonial.name}</p>
              </div>
            </div>
          ))}
        </Carousel>
      </div>
    </div>
  );
};

export default HowItWorks;
