"use client";

import React from "react";
import Link from 'next/link'

export default function Services() {
  return (
    <div className="flex flex-col gap-8 justify-center items-center">
      <div className="flex flex-col lg:flex-row justify-center items-center mt-8">
        {/* Left Card */}
        <div className="w-[93vw] sm:w-[80vw] lg:w-[40vw] mb-8 lg:mb-0">
          <div className="h-[350px] w-full border border-gray-400 rounded-xl grid grid-rows-12 overflow-hidden bg-white shadow-md">
            {/* Image section */}
            <div className="w-full h-full row-span-6 sm:row-span-8">
              <img
                src="rajz2 (2).jpg"
                alt="Service 1"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Description section */}
            <div className="flex flex-col justify-center text-center p-4 row-span-6 sm:row-span-4">
              <h1 className="text-lg font-semibold mb-4">
                Próbálja ki az új funkciónkat!
              </h1>
              <p className="text-md font-medium">
                Rajzolja be a térképen a pontos területet, ahol ingatlant keres!
              </p>
            </div>
          </div>
        </div>
        {/* Right Card */}
        <div className="w-[93vw] sm:w-[80vw] lg:w-[40vw] lg:ml-8">
          <div className="h-[350px] w-full border border-gray-400 rounded-xl grid grid-rows-12 sm:grid-cols-1 overflow-hidden bg-white shadow-md">
            {/* Image section */}
            <div className="w-full h-full row-span-6 sm:row-span-8">
              <img
                src="ingatlanok.jpg"
                alt="Service 2"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Description section */}
            <div className="flex flex-col items-center justify-center p-4 row-span-6 sm:row-span-4">
              <h1 className="text-lg font-semibold mb-4">
                Nem tudja mit keres?
              </h1>
             <Link href="/ingatlanok" className="flex items-center justify-center px-4 py-2 bg-amber-300 font-semibold text-black rounded-full hover:bg-amber-100 hover:text-black cursor-pointer transform transition-transform hover:scale-110 min-h-12 text-center">
               Böngésszen az összes ingatlan közt!
             </Link>
            </div>
          </div>
        </div>
      </div>
      {/*Second row*/}
      <div className="flex flex-col lg:flex-row justify-center items-center lg:mt-8 mb-8">
        {/* Left Card */}
        <div className="w-[93vw] sm:w-[80vw] lg:w-[40vw] mb-8 lg:mb-0">
          <div className="h-[350px] w-full border border-gray-400 rounded-xl grid grid-rows-12 overflow-hidden bg-white shadow-md">
            {/* Image section */}
            <div className="w-full h-full row-span-6 sm:row-span-8">
              <img
                src="1.jpg"
                alt="Service 1"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Description section */}
            <div className="flex flex-col justify-center p-4 row-span-6 sm:row-span-4">
              <ul className="flex flex-col gap-2 items-center list-disc pl-5">
                <li className="text-lg font-semibold">Ingatlanértékesítés</li>
                <li className="text-lg font-semibold">Bérbeadás</li>
                <li className="text-lg font-semibold">Értékbecslés</li>
              </ul>
            </div>
          </div>
        </div>
        {/* Right Card */}
        <div className="w-[93vw] sm:w-[80vw] lg:w-[40vw] lg:ml-8">
          <div className="h-[350px] w-full border border-gray-400 rounded-xl grid grid-rows-12 sm:grid-cols-1 overflow-hidden bg-white shadow-md">
            {/* Image section */}
            <div className="w-full h-full row-span-6 sm:row-span-8">
              <img
                src="2.jpg"
                alt="Service 2"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Description section */}
            <div className="flex flex-col justify-center items-center gap-2 p-4 row-span-6 sm:row-span-4">
              <div className="flex items-center gap-2">
                <span className="mr-2">
                  <i className="fa-solid fa-phone-volume"></i>
                </span>
                <div className="text-lg font-bold hover:text-amber-300 cursor-pointer">
                  +36 30 123 4567
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-2">
                  <i className="fa-solid fa-phone-volume"></i>
                </span>
                <div className="text-lg font-bold hover:text-amber-300 cursor-pointer">
                  +36 30 123 4567
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-3.5">
                  <i className="fa-solid fa-envelope"></i>
                </span>
                <div className="text-lg font-bold hover:text-amber-300 cursor-pointer">
                  info@email.hu
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    );
  }