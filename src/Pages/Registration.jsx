import React from "react";
import { motion } from "framer-motion";

const Registration = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
      <section className="w-full max-w-6xl">
        <motion.div
          className="container grid gap-8 mx-auto lg:grid-cols-2 xl:grid-cols-5 rounded-2xl shadow-2xl overflow-hidden bg-white dark:bg-gray-800"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Left side */}
          <motion.div
            className="bg-[url('/images/13.jpg')] bg-cover bg-center w-full px-8 py-16 rounded-l-2xl sm:px-12 md:px-16 xl:col-span-2 dark:bg-gray-50 relative"
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="absolute inset-0 bg-black/20 rounded-l-2xl"></div>
            <div className="relative z-10">
              <motion.h1
                className="text-5xl font-bold text-white mb-6 leading-tight"
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.4 }}
              >
                Join <br />
                <span className="text-6xl text-violet-400 font-extrabold drop-shadow-lg">
                  ShopEase
                </span>
              </motion.h1>

              <motion.p
                className="my-8 text-lg text-gray-200 font-medium"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.6 }}
              >
                Create your account to unlock exclusive deals, faster checkout,
                and personalized shopping experiences.
              </motion.p>

              {/* Form */}
              <motion.form
                className="self-stretch space-y-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                {/* Inputs */}
                {["Full Name", "Email Address", "Phone Number", "Password", "Confirm Password"].map(
                  (label, i) => (
                    <motion.div
                      key={i}
                      className="flex justify-center"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: 1 + i * 0.15 }}
                    >
                      <div className="relative w-72 group">
                        <span className="absolute -left-0.5 top-2 bottom-2 w-1.5 rounded-lg bg-gradient-to-b from-indigo-400 to-purple-500 opacity-80 transition-all duration-300 group-focus-within:opacity-100 group-focus-within:from-indigo-500 group-focus-within:to-purple-600"></span>
                        <input
                          type={
                            label.toLowerCase().includes("email")
                              ? "email"
                              : label.toLowerCase().includes("password")
                              ? "password"
                              : "text"
                          }
                          id={label.replace(/\s+/g, "").toLowerCase()}
                          placeholder=""
                          className="peer w-full pl-7 pr-5 pt-7 pb-3 text-base text-gray-800 bg-white/95 border border-gray-300 rounded-xl shadow-lg focus:border-transparent focus:ring-3 focus:ring-indigo-300 focus:outline-none transition-all duration-300 placeholder-transparent backdrop-blur-sm"
                        />
                        <label
                          htmlFor={label.replace(/\s+/g, "").toLowerCase()}
                          className="absolute left-7 top-4 text-sm font-medium text-gray-600 transition-all duration-200 ease-in-out peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-indigo-400 peer-focus:font-semibold cursor-text"
                        >
                          {label}
                        </label>
                      </div>
                    </motion.div>
                  )
                )}

                {/* Register Button */}
                <motion.div
                  className="flex justify-center pt-2"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button
                    type="submit"
                    className="w-72 btn py-3.5 font-bold rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg hover:from-violet-600 hover:to-purple-700 transform transition-all duration-300 focus:ring-3 focus:ring-violet-300 focus:outline-none"
                  >
                    Create Account
                  </button>
                </motion.div>
              </motion.form>
            </div>
          </motion.div>

          {/* Right side */}
          <motion.div
            className="object-cover w-full rounded-r-2xl xl:col-span-3 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center p-12"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              className="text-center max-w-2xl"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                Start Your Shopping Journey Today
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                Join thousands of happy customers who enjoy fast delivery,
                secure payments, and exclusive member-only discounts.
              </p>

              <div className="grid grid-cols-2 gap-6 mt-10">
                {[
                  { title: "10% Off", desc: "First Order Discount" },
                  { title: "Free", desc: "Shipping Over $50" },
                  { title: "500+", desc: "Brands Available" },
                  { title: "24/7", desc: "Customer Support" },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="bg-white/50 dark:bg-gray-800/50 rounded-xl p-4 shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 1 + i * 0.2 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                      {item.title}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {item.desc}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Registration;
