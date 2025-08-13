import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const CarRental = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        centerMode: true, // Enable center mode to add spacing
        centerPadding: '20px', // Add padding around center item
        autoplay: true, // Enable autoplay
        autoplaySpeed: 3000, // Slide every 3 seconds
        responsive: [
            {
                breakpoint: 1024, // Tablet screen size (1024px)
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    autoplaySpeed: 3000, // Ensure autoplay is consistent on smaller screens
                },
            },
            {
                breakpoint: 768, // Mobile screen size (768px)
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                    autoplaySpeed: 3000,
                },
            },
        ],
    };

    const cars = [
        {
            id: 1,
            name: 'Maruti Suzuki Sx4 2020',
            features: 'Manual. Petrol. 5 Seaters',
            rating: 4.8,
            availableFrom: '15 February',
            price: 'INR 169/hr',
            location: 'Hyderabad',
            image: 'assets/car-1.jpg',
        },
        {
            id: 2,
            name: 'Toyota Corolla 2021',
            features: 'Automatic. Diesel. 5 Seaters',
            rating: 4.7,
            availableFrom: '20 February',
            price: 'INR 189/hr',
            location: 'Bangalore',
            image: 'assets/car-2.jpg',
        },
        {
            id: 3,
            name: 'Honda City 2020',
            features: 'Manual. Petrol. 5 Seaters',
            rating: 4.9,
            availableFrom: '25 February',
            price: 'INR 199/hr',
            location: 'Chennai',
            image: 'assets/car-3.jpg',
        },
        {
            id: 4,
            name: 'Ford Mustang 2021',
            features: 'Automatic. Petrol. 4 Seaters',
            rating: 4.6,
            availableFrom: '28 February',
            price: 'INR 250/hr',
            location: 'Mumbai',
            image: 'assets/car-4.jpg',
        },
        {
            id: 5,
            name: 'Hyundai Creta 2021',
            features: 'Manual. Diesel. 5 Seaters',
            rating: 4.7,
            availableFrom: '10 March',
            price: 'INR 210/hr',
            location: 'Pune',
            image: 'assets/car-5.jpg',
        },
    ];

    return (
        <div className="flex flex-col items-center py-10 px-4 sm:px-8">
            <h2 className="text-lg text-gray-500">Check out our new cars</h2>
            <h1 className="text-3xl font-bold text-red-500 mb-8 text-center">Cars We're Offering for Rentals</h1>
            <Slider {...settings} className="w-full max-w-7xl">
                {cars.map(car => (
                    <div key={car.id} className="border rounded-lg shadow-lg overflow-hidden mx-2 mb-4">
                        <img
                            src={car.image}
                            alt={car.name}
                            className="w-full h-48 sm:h-56 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-lg font-bold">{car.name}</h3>
                            <p className="text-gray-500">{car.features}</p>
                            <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center">
                                    <i className="fas fa-star text-yellow-500"></i>
                                    <span className="ml-1 text-gray-700">{car.rating}</span>
                                </div>
                            </div>
                            <div className="mt-4">
                                <p className="text-gray-500">Available from {car.availableFrom}</p>
                                <p className="text-gray-500">{car.price}</p>
                            </div>
                            <div className="flex items-center justify-between mt-4">
                                <p className="text-gray-700">{car.location}</p>
                            </div>
                            <button className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg">Book Now</button>
                        </div>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default CarRental;
