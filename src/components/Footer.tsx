const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white px-4 py-8 pb-12">
      {/* Header Links Section */}
      <div className="flex flex-col sm:flex-row sm:justify-around border-b border-gray-700 pb-6 space-y-4 sm:space-y-0 text-center">
        <div className="font-bold text-orange-500">ABOUT US</div>
        <div className="font-bold">COMPANY PROFILE</div>
        <div className="font-bold">CAREERS</div>
        <div className="font-bold">HELP & SUPPORT</div>
      </div>

      {/* Content Section */}
      <div className="text-center py-8">
        <p className="mb-4 px-2 max-w-4xl mx-auto">
          Drive My Car is the leading marketplace for car sharing in emerging markets, with over 20,000 cars on its technology-driven platform across India, Indonesia, and Egypt. Drive My Car empowers host entrepreneurs to safely and easily share their cars to earn additional passive income.
        </p>
        <p className="mb-4 px-2 max-w-4xl mx-auto">
          Guests in the Drive My Car community enjoy a diverse, affordable selection of cars to unlock memorable driving experiences with friends and family.
        </p>
        <p className="mb-8 px-2 max-w-4xl mx-auto">
          Founded in 2013 and headquartered in Bengaluru, Drive My Car operates in over 45 cities across India, Indonesia, and Egypt.
        </p>

        {/* Social Icons */}
        <div className="flex flex-col sm:flex-row justify-center items-center mb-8 space-y-4 sm:space-y-0">
          <p className="mr-4 font-semibold">Let's keep in touch</p>
          <div className="flex">
            <i className="fab fa-instagram fa-2x mx-2"></i>
            <i className="fab fa-twitter fa-2x mx-2"></i>
          </div>
        </div>

        {/* Download Section */}
        <div className="mb-4">
          <p className="font-bold">DOWNLOAD Drive My Car APP</p>
          <p>We have incredible offers, discounts & much more in our app.</p>
          <div className="flex justify-center mt-4 flex-wrap gap-4">
            <img
              src="https://1000logos.net/wp-content/uploads/2020/08/App-Store-Logo-2013.png"
              alt="App Store Icon"
              className="w-28 h-16 object-contain"
            />
            <img
              src="https://cdn-icons-png.flaticon.com/512/732/732208.png"
              alt="Google Play Icon"
              className="w-20 h-16 object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
