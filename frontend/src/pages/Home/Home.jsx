import React, { useEffect, useState } from "react";
import img from "../../assets/2.png";
import img1 from "../../assets/1.png";
import img2 from "../../assets/4.png";
import l1 from "../../assets/l1.png";
import l2 from "../../assets/l2.png";
import l3 from "../../assets/l3.png";
import l4 from "../../assets/l4.png";
import l5 from "../../assets/l5.png";
import chair1 from "../../assets/redChair.png";
import chair2 from "../../assets/whiteChair.png";
import "./Home.css";
import Slider from '../Slider'

const images = [img, img1, img2];
const logoImages = [l1, l2, l3, l4, l5, l1, l2, l3, l4, l5];

const Home = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [active, setActive] = useState("Best Deals");

    // Auto slide every 7s
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length);
        }, 7000);
        return () => clearInterval(interval);
    }, [images.length]);

    // Get left, center, right indexes
    const getIndexes = () => {
        const left = (currentIndex - 1 + images.length) % images.length;
        const right = (currentIndex + 1) % images.length;
        return { left, center: currentIndex, right };
    };

    const { left, center, right } = getIndexes();

    return (
        <>
            <section className="mt-16 flex flex-col items-center justify-center ">
                <h1 className="text-1xl md:text-2xl select-none">Elevate Your Space with</h1>
                <p className="text-5xl mt-4 text-center md:text-8xl select-none">LUXURY & COMFORT</p>

                {/* Slider */}
                <div className="relative flex items-center justify-center -z-10 mt-10 h-[400px] gap-5 md:gap-10 overflow-hidden">
                    {/* Left Image */}
                    <img
                        src={images[left]}
                        alt="left"
                        className="w-64 h-64 select-none object-cover rounded-lg opacity-70 scale-90 "
                        id="img-transition"
                    />

                    {/* Center Image */}
                    <img
                        src={images[center]}
                        alt="center"
                        className="w-96 h-96 select-none object-cover z-10 mx-[-20px] scale-110 "
                        id="img-transition"
                    />

                    {/* Right Image */}
                    <img
                        src={images[right]}
                        alt="right"
                        className="w-64 h-64 select-none object-cover rounded-lg opacity-70 scale-90 "
                        id="img-transition"
                    />
                </div>

                {/* Pagination dots */}
                <div className="flex mt-6 gap-2">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setCurrentIndex(index)}
                            className={`w-6 h-2 rounded-full 
                            transition-colors duration-700
                            ${index === center ? "bg-black" : "bg-gray-400"}`}
                        />
                    ))}
                </div>
            </section>

            {/* Logo Slider */}
            <section className="mt-32 mb-10 overflow-hidden">
                <div className="logo-slider">
                    <div className="logo-track">
                        {logoImages.concat(logoImages).map((logo, index) => (
                            <img key={index} src={logo} alt="logo" />
                        ))}
                    </div>
                </div>
            </section>

            <section>
                <div className="flex flex-col items-center justify-center mb-25 mt-15">
                    <strong className="text-2xl md:text-4xl select-none">Why Our Deals Are Best</strong>
                    <p className="mt-4 text-center max-w-2xl px-4 md:px-0 select-none">
                        Elevate your everyday beauty routine with Esanor lipsticks, where artistry meets
                        elegance. These lipsticks are not just makeup, they're an expression of your individuality.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-9 px-[45px] md:px-[130px]">
                    <div className="h-40 border border-gray-700 rounded-lg overflow-hidden" id="box">
                        <h2 className="text-lg text-center select-none mt-4 font-semibold">Comfortable Seating</h2>
                        <p className="text-[12px] text-center p-4">
                            Our Furniture designed with your comfort in mind. With ergonomic features,
                            plush cushioning, and lumbar support, you'll enjoy hours of relaxation.
                        </p>
                    </div>

                    <div className="h-40 border border-gray-700 rounded-lg overflow-hidden" id="box">
                        <h2 className="text-lg text-center select-none mt-4 font-semibold">Quality Craftsmanship</h2>
                        <p className="text-[12px] text-center p-4">
                            We take pride in the quality of our furniture. Each piece is crafted with
                            precision using durable materials, ensuring longevity, reliability and durability.
                        </p>
                    </div>

                    <div className="h-40 border border-gray-700 rounded-lg overflow-hidden" id="box">
                        <h2 className="text-lg text-center select-none mt-4 font-semibold">Stylish Designs</h2>
                        <p className="text-[12px] text-center p-4">
                            Elevate your interior with our stylish furniture designs. From modern and
                            minimalist to classic and elegant, we offer a variety of styles to suit your taste.
                        </p>
                    </div>

                    <div className="h-40 border border-gray-700 rounded-lg overflow-hidden" id="box">
                        <h2 className="text-lg text-center select-none mt-4 font-semibold">Affordable Luxury</h2>
                        <p className="text-[12px] text-center p-4">
                            Enjoy premium quality without overspending. Our furniture blends elegance,
                            comfort, and durability at prices that fit your budget.
                        </p>
                    </div>
                </div>
            </section>

            <section className="px-10 mt-30">
                <div>
                    <strong className="text-[25px] md:text-4xl select-none">Why Choose Us</strong>
                    <p className="text-[10px] md:text-[12px]  mt-3 mb-15">
                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. <br />
                        In autem itaque, consectetur alias dolorem modi quae debitis possimus
                    </p>
                </div>

                {/* first section */}
                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 mb-9">
                    <img src={chair1} alt="chair" className="w-[350px] mx-auto md:mx-0" />
                    <p className="text-[10px] md:text-[12px] leading-relaxed text-center md:text-left">
                        <strong className="text-2xl">ComfortPro 3000</strong>
                        <br />
                        Experience ultimate relaxation with the ComfortPro 3000. Designed with ergonomic features, plush cushioning,
                        and lumbar support, this chair ensures hours of comfort whether you are working, reading, or simply lounging.
                        Its durable build and premium materials make it a perfect addition to any living or office space.
                    </p>
                </div>

                {/* second section */}
                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10  mb-9">
                    <p className="text-[10px] md:text-[12px] leading-relaxed text-center md:text-left order-2 md:order-1">
                        <strong className="text-2xl">LuxeSeat Elite</strong>
                        <br />
                        The LuxeSeat Elite combines modern aesthetics with superior comfort. Its sleek design fits perfectly in
                        contemporary interiors, while its supportive cushioning and high-quality materials provide long-lasting
                        relaxation. Whether for work or leisure, the LuxeSeat Elite elevates your seating experience.
                    </p>
                    <img src={chair2} alt="chair" className="w-[650px] mx-auto md:mx-0 order-1 md:order-2" />
                </div>
            </section>

            {/* ✅ Button Section */}
            <section className="px-10 mt-30">
                <div className="">
                    <h2 className="text-4xl mb-3">Our Featured Products</h2>
                    <p className="text-[12px] mb-9">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi nemo, eos, quam esse, <br />
                        doloremque iusto corrupti perspiciatis sit ex velit eum culpa animi pariatur voluptatem vel dolores explicabo error quae.
                    </p>
                </div>

                <div className="w-70 h-15 rounded-sm bg-gray-500 flex flex-row items-center justify-center gap-6 p-2 mb-5">
                    <h1
                        onClick={() => setActive("Best Deals")}
                        className={`cursor-pointer p-2 rounded-sm transition-colors duration-200 ${active === "Best Deals" ? "bg-orange-500 text-white" : "bg-white"
                            }`}
                    >
                        Best Deals
                    </h1>

                    <span className="text-white">|</span>

                    <h1
                        onClick={() => setActive("Most Popular")}
                        className={`cursor-pointer p-2 rounded-sm transition-colors duration-200 ${active === "Most Popular" ? "bg-orange-500 text-white" : "bg-white"
                            }`}
                    >
                        Most Popular
                    </h1>
                </div>

               <Slider/>
            </section>
        </>
    );
};

export default Home;
