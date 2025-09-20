"use client";
import React from "react";

const HomePage = () => {
  const handleScrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-400 via-green-300 to-gray-200 text-black">
      {/* Header */}
      
        <h1 className="text-xl font-bold">My Website</h1>
        <nav className="space-x-6">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-gray-700 hover:text-indigo-600"
          >
            Home
          
          
          
          </button>
        </nav>
      
        {/* Text Side */}
        <div className="max-w-lg space-y-6">
          <h2 className="text-4xl font-bold leading-snug">
            Welcome to My Simple Website
          </h2>
          <p className="text-gray-600">
            This is a demo home page built with Next.js 15 and Tailwind CSS.
          </p>
        </div>

        {/* Image Side */}
        <div className="mt-10 md:mt-0">
          <img
            src="volf.jpg"
            alt="Sample"
            className="rounded-xl shadow-lg"
          />
        </div>

      {/* About Section */}
      <section
        id="about"
        className="px-8 py-20 bg-white shadow-inner text-center"
      >
        <h2 className="text-3xl font-bold mb-6">About Us</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          This is the About section. You can write more details about your
          project, company, or anything you want here. Clicking the About button
          will take you here smoothly.
        </p>
      </section>
    </main>
  );
};

export default HomePage;
