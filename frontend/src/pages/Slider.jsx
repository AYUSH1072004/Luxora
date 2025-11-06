import React, { useState } from "react";
import img from "../assets/1.png";
import img2 from "../assets/2.png";
import img3 from "../assets/4.png";
import img4 from "../assets/redChair.png";

const SimpleSlider = () => {
  const products = [
    { src: img, name: "Wooden Chair", price: "₹2,499", desc: "Elegant wooden finish" },
    { src: img2, name: "Modern Lamp", price: "₹1,899", desc: "Warm ambient light" },
    { src: img3, name: "Table Set", price: "₹4,999", desc: "Perfect for your dining" },
    { src: img4, name: "Red Chair", price: "₹3,299", desc: "Comfort meets style" },
    { src: img2, name: "Wall Clock", price: "₹999", desc: "Minimalist design" },
    { src: img3, name: "Sofa", price: "₹9,499", desc: "Soft and luxurious" },
  ];

  const [index, setIndex] = useState(0);

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % Math.ceil(products.length / 3));
  };

  const prevSlide = () => {
    setIndex((prev) =>
      prev === 0 ? Math.ceil(products.length / 3) - 1 : prev - 1
    );
  };

  const itemsPerSlide = window.innerWidth < 768 ? 1 : 3;

  return (
    <div className="w-full flex flex-col items-center justify-center my-10 select-none">
      <div className="relative w-full max-w-6xl overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(-${index * 100}%)`,
          }}
        >
          {products.map((product, i) => (
            <div
              key={i}
              className="w-full md:min-w-[33.33%] min-w-full flex flex-col items-center justify-center px-4"
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">
                <img
                  src={product.src}
                  alt={product.name}
                  className="w-full h-64 object-cover pointer-events-none select-none"
                  draggable="false"
                />
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold select-none">{product.name}</h3>
                  <p className="text-gray-500 text-sm select-none">{product.desc}</p>
                  <p className="text-xl font-bold mt-2 text-green-600 select-none">
                    {product.price}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 left-3 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80 transition select-none"
        >
          ‹
        </button>

        <button
          onClick={nextSlide}
          className="absolute top-1/2 right-3 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80 transition select-none"
        >
          ›
        </button>
      </div>

      {/* Dots */}
      <div className="flex gap-2 mt-4 select-none">
        {Array.from({ length: Math.ceil(products.length / itemsPerSlide) }).map(
          (_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full ${
                i === index ? "bg-black" : "bg-gray-400"
              } select-none`}
            ></button>
          )
        )}
      </div>
    </div>
  );
};

export default SimpleSlider;
