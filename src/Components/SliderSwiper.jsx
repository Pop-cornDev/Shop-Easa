import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const slides = [
  {
    title: "Summer Collection 2023",
    description: "Get up to 40% off on our new summer arrivals. Limited time offer!",
    cta: "Shop Now",
    color: "from-blue-600 to-purple-700",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2073&q=80",
  },
  {
    title: "Electronics Sale",
    description: "Latest gadgets with amazing discounts. Free shipping on orders above $99.",
    cta: "Explore Deals",
    color: "from-amber-500 to-orange-600",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
  },
  {
    title: "Home & Living",
    description: "Refresh your space with our exclusive home collection. Up to 30% off.",
    color: "from-green-500 to-teal-700",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2058&q=80",
  },
];

export default function EcommerceSlider() {
  return (
    <div className="max-w-7xl mx-auto ">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        loop={true}
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{ 
          clickable: true,
          dynamicBullets: true,
          renderBullet: (index, className) => {
            return `<span class="${className}" style="background-color: #fff; width: 12px; height: 12px; opacity: 0.7; margin: 0 4px;"></span>`;
          },
        }}
        navigation={{
          nextEl: '.swiper-button-next',
        }}
        modules={[Autoplay, Pagination, Navigation]}
        className="relative group  overflow-hidden shadow-2xl hover:shadow-3xl transition-all duration-500"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="h-[400px] md:h-[500px] lg:h-[550px] overflow-hidden relative"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.6), rgba(0,0,0,0.3)), url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <div className="absolute inset-0 flex flex-col justify-center items-start px-6 md:px-12 lg:px-24">
                <div className="max-w-2xl">
                  <div className="mb-2">
                    <span className={`inline-block px-3 py-1 text-xs font-semibold text-white bg-gradient-to-r ${slide.color} rounded-full`}>
                      Limited Time
                    </span>
                  </div>
                  <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 leading-tight drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl text-gray-100 mb-8 max-w-xl drop-shadow-md">
                    {slide.description}
                  </p>
                 
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
        
        {/* Remove the previous button and keep only the next button */}
        <div className="swiper-button-next absolute right-4 top-1/2 transform -translate-y-1/2 z-10 text-white bg-black/30 hover:bg-black/50 rounded-full w-12 h-12 flex items-center justify-center transition-all duration-300 opacity-70 group-hover:opacity-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </Swiper>
      
     
      
    </div>
  );
}