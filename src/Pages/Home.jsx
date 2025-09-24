import React from 'react';
import SliderSwiper from '../Components/SliderSwiper';
import { motion, scale } from "framer-motion";
import Products from './Products';

const Home = () => {
    return (
        <div>
            {/* Hero Slider */}
            <motion.div
                initial={{ opacity: 0, y: -50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
            >
                <SliderSwiper />
            </motion.div>

            {/* Welcome Text */}
            <motion.div
                className="text-center my-10 px-4"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            >
                <h1 className="text-3xl font-bold mb-4">
                    Welcome to Our E-Commerce Store!
                </h1>
                <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                    Discover a wide range of products at unbeatable prices.
                    Shop now and enjoy exclusive deals!
                </p>
            </motion.div>

            {/* Feature Cards */}
            <motion.div
                className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12 px-6"
                initial="hidden"
                animate="visible"
                variants={{
                    hidden: { opacity: 0 },
                    visible: {
                        opacity: 1,
                        transition: {
                            staggerChildren: 0.2,
                        },
                    },
                }}
            >
                {[
                    { title: "Fast Delivery", desc: "Get your products delivered in no time." },
                    { title: "Best Prices", desc: "We offer unbeatable deals and discounts." },
                    { title: "Secure Payments", desc: "Your transactions are safe with us." },
                ].map((feature, i) => (
                    <motion.div
                        key={i}
                        className="bg-gradient-to-br  p-6 rounded-xl shadow-lg text-center hover:scale-105 transition-transform"
                        variants={{
                            hidden: { opacity: 0, y: 30 },
                            visible: { opacity: 1, y: 0 },
                        }}
                    >
                        <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                            {feature.title}
                        </h3>
                        <p className="">
                            {feature.desc}
                        </p>
                    </motion.div>
                ))}
            </motion.div>
            <br /><br />

            <motion.div
                className="text-center my-10 px-4 lg:text-4xl font-bold"
                initial={{ opacity: 0, y: 40 }}   // start faded & moved down
                whileInView={{ opacity: 1, y: 0 }} // fade in & move up when visible
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                viewport={{ once: true }}
            >

                <h1>Our Products</h1>
            </motion.div>



            <motion.div
                initial={{ opacity: 0, y: 40 }}   // start faded & moved down
                whileInView={{ opacity: 1, y: 0 }} // fade in & move up when visible
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                viewport={{ once: true }}>
                   <Products { ...scale } />
            </motion.div>
        </div>
    );
};

export default Home;
