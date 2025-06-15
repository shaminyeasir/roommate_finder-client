import React from 'react';

const Banner = () => {
    return (
        <div>
            <div className="carousel w-full mt-[50px]">
                {/* Slide  1 */}
                <div id="slide1" className="carousel-item relative w-full">
                    <div className="bg-green-200 w-full flex items-center justify-center h-[300px] sm:h-[400px] md:h-[500px] px-4 sm:px-8 text-center">
                        <div>
                            <h1 className="text-3xl md:text-5xl font-bold mb-4">Welcome To Roommate <span className='text-orange-400'>Finder</span></h1>
                            <p className="text-lg md:text-xl">Find your perfect roommate quickly, easily, and safely.</p>
                        </div>
                    </div>
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide3" className="btn btn-circle">❮</a>
                        <a href="#slide2" className="btn btn-circle">❯</a>
                    </div>
                </div>

                {/* Slide 2 */}
                <div id="slide2" className="carousel-item relative w-full">
                    <div className="bg-purple-200 w-full flex items-center justify-center h-[300px] sm:h-[400px] md:h-[500px] px-4 sm:px-8 text-center">
                        <div>
                            <h1 className="text-3xl md:text-5xl font-bold mb-4">Verified Listings</h1>
                            <p className="text-lg md:text-xl">View genuine posts from people looking for roommates near your location.</p>
                        </div>
                    </div>
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide1" className="btn btn-circle">❮</a>
                        <a href="#slide3" className="btn btn-circle">❯</a>
                    </div>
                </div>

                {/* Slide 3 */}
                <div id="slide3" className="carousel-item relative w-full">
                    <div className="bg-sky-200 w-full flex items-center justify-center h-[300px] sm:h-[400px] md:h-[500px] px-4 sm:px-8 text-center">
                        <div>
                            <h1 className="text-3xl md:text-5xl font-bold mb-4">Post and Browse</h1>
                            <p className="text-lg md:text-xl">Easily find roommates by posting based on rent, room type, location, and lifestyle.</p>
                        </div>
                    </div>
                    <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                        <a href="#slide2" className="btn btn-circle">❮</a>
                        <a href="#slide1" className="btn btn-circle">❯</a>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Banner;