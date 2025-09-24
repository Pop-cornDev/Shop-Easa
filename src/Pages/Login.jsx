import React from "react";
import { motion } from "framer-motion";

const Login = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br flex items-center justify-center p-4">
      <section className="w-full max-w-6xl">
        <div className="container grid gap-8 mx-auto lg:grid-cols-2 xl:grid-cols-5 rounded-2xl shadow-2xl overflow-hidden bg-white dark:bg-gray-800">
          {/* Left side */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="bg-[url('/images/13.jpg')] bg-cover bg-center w-full px-8 py-16 rounded-l-2xl sm:px-12 md:px-16 xl:col-span-2 dark:bg-gray-50 relative"
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 rounded-l-2xl"></div>
            <div className="relative z-10">
              <motion.h1
                initial={{ y: -40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-5xl font-bold text-white mb-6 leading-tight"
              >
                Log in with <br />
                <span className="text-6xl text-violet-400 font-extrabold drop-shadow-lg">
                  ShopEase
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="my-8 text-lg text-gray-200 font-medium"
              >
                Log in to your account to explore exclusive deals, track your
                orders, and enjoy personalized shopping experiences.
              </motion.p>

              {/* Form */}
              <motion.form
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.6 }}
                className="self-stretch space-y-6"
              >
                {/* Email */}
                <div className="flex justify-center">
                  <div className="relative w-72 group">
                    <span className="absolute -left-0.5 top-2 bottom-2 w-1.5 rounded-lg bg-gradient-to-b from-indigo-400 to-purple-500 opacity-80 transition-all duration-300 group-focus-within:opacity-100" />
                    <input
                      type="text"
                      id="email"
                      placeholder=""
                      className="peer w-full pl-7 pr-5 pt-7 pb-3 text-base text-gray-800 bg-white/95 border border-gray-300 rounded-xl shadow-lg focus:ring-3 focus:ring-indigo-300 focus:outline-none placeholder-transparent backdrop-blur-sm"
                    />
                    <label
                      htmlFor="email"
                      className="absolute left-7 top-4 text-sm font-medium text-gray-600 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-indigo-400 peer-focus:font-semibold cursor-text"
                    >
                      Email
                    </label>
                  </div>
                </div>

                {/* Password */}
                <div className="flex justify-center">
                  <div className="relative w-72 group">
                    <span className="absolute -left-0.5 top-2 bottom-2 w-1.5 rounded-lg bg-gradient-to-b from-indigo-400 to-purple-500 opacity-80 transition-all duration-300 group-focus-within:opacity-100" />
                    <input
                      type="password"
                      id="password"
                      placeholder=""
                      className="peer w-full pl-7 pr-5 pt-7 pb-3 text-base text-gray-800 bg-white/95 border border-gray-300 rounded-xl shadow-lg focus:ring-3 focus:ring-indigo-300 focus:outline-none placeholder-transparent backdrop-blur-sm"
                    />
                    <label
                      htmlFor="password"
                      className="absolute left-7 top-4 text-sm font-medium text-gray-600 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-500 peer-focus:top-2 peer-focus:text-sm peer-focus:text-indigo-400 peer-focus:font-semibold cursor-text"
                    >
                      Password
                    </label>
                  </div>
                </div>

                {/* Button */}
                <div className="flex justify-center pt-2">
                  <button
                    type="submit"
                    className="w-72 py-3.5 font-bold rounded-xl bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg hover:scale-105 transition-all duration-300 focus:ring-3 focus:ring-violet-300"
                  >
                    Login
                  </button>
                </div>
              </motion.form>

              {/* Divider */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.7 }}
                className="flex items-center pt-6 space-x-2"
              >
                <div className="flex-1 h-px bg-gray-300/60"></div>
                <p className="px-3 text-sm text-gray-200 font-medium">
                  Login with social accounts
                </p>
                <div className="flex-1 h-px bg-gray-300/60"></div>
              </motion.div>

              {/* Social Login */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="flex justify-center space-x-6 pt-4"
              >
                <button className="p-3.5 rounded-xl bg-white/20 hover:bg-white/30 transition-all transform hover:scale-110 backdrop-blur-sm">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    className="w-6 h-6 fill-white"
                  >
                    <path d="M16.318 13.714v5.484h9.078c-0.37 2.354-2.745 6.901-9.078 6.901-5.458 0-9.917-4.521-9.917-10.099s4.458-10.099 9.917-10.099c3.109 0 5.193 1.318 6.38 2.464l4.339-4.182c-2.786-2.599-6.396-4.182-10.719-4.182-8.844 0-16 7.151-16 16s7.156 16 16 16c9.234 0 15.365-6.49 15.365-15.635 0-1.052-0.115-1.854-0.255-2.651z"></path>
                  </svg>
                </button>
              </motion.div>

              {/* Sign up link */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="mt-8 text-center text-gray-200 font-medium"
              >
                Don’t have an account?
                <a
                  href="/registration"
                  className="text-violet-300 font-bold hover:text-white underline ml-2 transition-colors duration-200"
                >
                  Sign up
                </a>
              </motion.p>
            </div>
          </motion.div>

          {/* Right side */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            className="object-cover w-full rounded-r-2xl xl:col-span-3 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-700 dark:to-gray-600 flex items-center justify-center p-12"
          >
            <div className="text-center max-w-2xl lg:mt-[-150px]">
              <motion.h2
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-4xl font-bold text-gray-800 dark:text-white mb-6"
              >
                Welcome Back to Your Shopping Destination
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed"
              >
                Access your wishlist, manage your orders, and discover
                personalized recommendations tailored just for you.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="grid grid-cols-2 gap-6 mt-10"
              >
                <div className="bg-white/50 dark:bg-gray-800/50 rounded-xl p-4 shadow-lg">
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    10K+
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Products Available
                  </div>
                </div>
                <div className="bg-white/50 dark:bg-gray-800/50 rounded-xl p-4 shadow-lg">
                  <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    24/7
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Customer Support
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Login;
