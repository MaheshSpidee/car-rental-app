const StatsBanner = () => {
    return (
        <div className="bg-black text-white py-4">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 px-4">
                <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold">30,000+</p>
                    <p className="text-sm sm:text-base">Verified Cars</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold">15,000+</p>
                    <p className="text-sm sm:text-base">Trusted Hosts</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold">2 Million+</p>
                    <p className="text-sm sm:text-base">KMS Driven</p>
                </div>
                <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold">15+ Cities</p>
                    <p className="text-sm sm:text-base">And Counting..</p>
                </div>
            </div>
        </div>
    );
};

export default StatsBanner;
