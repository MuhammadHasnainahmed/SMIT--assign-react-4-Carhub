import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";

function Upcomingcars() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchdata = async () => {
      let api = await fetch("https://api.npoint.io/ca2a18861677d4702e51");
      let result = await api.json();
      setData(result);
    };
    fetchdata();
  }, []);

  return (
    <>
      <h1 className="text-4xl font-semibold text-center m-8 mt-20">
        Upcoming Cars
      </h1>

      <div className="relative max-w-7xl mx-auto">
        <Swiper
          modules={[Navigation]}
          navigation={{ nextEl: ".swiper-button-next", prevEl: ".swiper-button-prev" }}
          spaceBetween={20}
          slidesPerView={4}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {data.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-white rounded-2xl shadow-md overflow-hidden">
                {/* Car Image */}
                <img
                  src={item.image}
                  alt="Car"
                  className="w-full h-48 object-cover"
                />

                {/* Car Info */}
                <div className="p-4">
                  <h2 className="text-lg font-semibold">
                    {item.brand} – {item.year}
                  </h2>
                  <p className="text-sm text-gray-500">
                    4.0 D5 PowerPulse Momentum 5dr AWD
                  </p>

                  {/* Details */}
                  <div className="flex justify-between text-sm text-gray-600 mt-3">
                    <span>{item.miles} Miles</span>
                    <span>{item.fuel_type}</span>
                    <span>{item.transmission}</span>
                  </div>

                  {/* Price + Button */}
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-xl font-bold text-gray-900">
                      ${item.price_usd}
                    </p>
                    <a
                      href="#"
                      className="text-blue-600 hover:underline font-medium text-sm"
                    >
                      View Details →
                    </a>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Swiper Arrows Center Bottom */}
        <div className="flex justify-center items-center mt-6 space-x-6">
          <button className="swiper-button-prev bg-gray-200 p-3 rounded-full shadow-md hover:bg-gray-300">
            ◀
          </button>
          <button className="swiper-button-next bg-gray-200 p-3 rounded-full shadow-md hover:bg-gray-300">
            ▶
          </button>
        </div>
      </div>
    </>
  );
}

export default Upcomingcars;
