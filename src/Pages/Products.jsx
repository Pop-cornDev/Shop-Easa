import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Products = () => {
    const [view, setView] = useState([]);

    useEffect(() => {
        fetch('/fakeData.json')
            .then(res => res.json())
            .then(data => setView(data))
            .catch(err => console.error("Error loading data:", err));
    }, []);

    const cardVariants = {
        hidden: { opacity: 0, y: 50 },
        visible: { 
            opacity: 1, 
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        },
        hover: {
            y: -8,
            scale: 1.02,
            transition: { duration: 0.3, ease: "easeInOut" }
        }
    };

    const imageVariants = {
        hover: {
            scale: 1.1,
            transition: { duration: 0.4, ease: "easeOut" }
        }
    };

    const buttonVariants = {
        hover: {
            scale: 1.05,
            backgroundColor: "#7c3aed",
            transition: { duration: 0.2 }
        },
        tap: { scale: 0.95 }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br py-12 px-4">
            <div className="max-w-7xl mx-auto">
                <motion.h1 
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-4xl font-bold text-center mb-12"
                >
                    Featured Products
                </motion.h1>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center">
                    {view.map((item, index) => (
                        <motion.div
                            key={item.id}
                            variants={cardVariants}
                            initial="hidden"
                            animate="visible"
                            whileHover="hover"
                            custom={index}
                            transition={{ delay: index * 0.1 }}
                            className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700"
                        >
                            {/* Badge */}
                            {item.stock < 10 && (
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                                        Low Stock
                                    </span>
                                </div>
                            )}

                            {/* Image Container */}
                            <div className="relative h-64 overflow-hidden">
                                <motion.img
                                    variants={imageVariants}
                                    whileHover="hover"
                                    src={item.img}
                                    alt={item.name}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                {/* Seller */}
                                <div className="flex items-center mb-3">
                                    <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                                        By {item.seller}
                                    </span>
                                </div>

                                {/* Product Name */}
                                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2 line-clamp-2 h-14">
                                    {item.name}
                                </h3>

                                {/* Description */}
                                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 line-clamp-2 h-10">
                                    {item.description}
                                </p>

                                {/* Price and Stock */}
                                <div className="flex justify-between items-center mb-4">
                                    <div>
                                        <span className="text-2xl font-bold text-violet-600 dark:text-violet-400">
                                            ${item.price}
                                        </span>
                                        {item.originalPrice && (
                                            <span className="text-sm text-gray-500 line-through ml-2">
                                                ${item.originalPrice}
                                            </span>
                                        )}
                                    </div>
                                    
                                    <div className="text-sm text-gray-500 dark:text-gray-400">
                                        <span className={`font-semibold ${item.stock < 10 ? 'text-red-500' : 'text-green-500'}`}>
                                            {item.stock} in stock
                                        </span>
                                    </div>
                                </div>

                                {/* Rating */}
                                <div className="flex items-center mb-4">
                                    <div className="flex text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <svg key={i} className={`w-4 h-4 ${i < Math.floor(item.rating || 4) ? 'fill-current' : 'fill-gray-300'}`} viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                                            </svg>
                                        ))}
                                    </div>
                                    <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                                        ({item.reviews || 24})
                                    </span>
                                </div>

                                {/* Action Buttons */}
                                <div className="flex gap-2">
                                    <motion.button
                                        variants={buttonVariants}
                                        whileHover="hover"
                                        whileTap="tap"
                                        className="flex-1 bg-gradient-to-r from-violet-500 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                                    >
                                        Add to Cart
                                    </motion.button>
                                    
                                    <motion.button
                                        whileHover={{ scale: 1.1 }}
                                        whileTap={{ scale: 0.9 }}
                                        className="p-3 border border-gray-300 dark:border-gray-600 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                                    >
                                        <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                        </svg>
                                    </motion.button>
                                </div>
                            </div>

                            {/* Hover Effect Border */}
                            <div className="absolute inset-0 border-2 border-transparent group-hover:border-violet-400/30 rounded-2xl transition-all duration-300 pointer-events-none" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;