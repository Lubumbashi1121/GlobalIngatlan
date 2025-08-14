"use client";

import React, { useState, useEffect } from "react";
import Image from 'next/image'
import mapboxgl from 'mapbox-gl';
import Link from 'next/link';

export default function SearchBar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selected, setSelected] = useState("Lakás");
  const [mapOpen, setMapOpen] = useState(false);

  const options = ["Lakás", "Ház", "Garázs"];

  useEffect(() => {
    if (mapOpen) {
      mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;
      const map = new mapboxgl.Map({
        container: 'mapbox-map',
        style: 'mapbox://styles/mapbox/streets-v12',
        center: [21.6211, 47.5316], // Debrecen coordinates
        zoom: 12,
      });
      return () => map.remove();
    }
  }, [mapOpen]);

  return (
    <div
      className="relative w-full h-[250px] flex items-center justify-center"
    >
      <Image
        src="/keresés.webp"
        alt="Keresés háttér"
        fill
        style={{ objectFit: "cover", objectPosition: "bottom" }}
        priority
      />
      <form className="w-full lg:w-9/10 grid grid-cols-20 gap-4 bg-white/70 rounded-2xl px-2 sm:px-8 py-6 backdrop-blur-sm z-0">
        {/* Checkboxes stacked vertically */}
        <div className="col-span-5 sm:col-span-4 md:col-span-3 lg:col-span-2 flex flex-col gap-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="listingType"
              className="w-3 sm:w-5 h-3 sm:h-5 accent-amber-300 cursor-pointer"
            />
            <span className="font-semibold">Kiadó</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="listingType"
              className="w-3 sm:w-5 h-3 sm:h-5 accent-amber-300 cursor-pointer"
            />
            <span className="font-semibold">Eladó</span>
          </label>
        </div>
        {/* Animated Dropdown */}
        <div className="col-span-15 sm:col-span-16 md:col-span-17 lg:col-span-6 relative">
          <button
            type="button"
            className="w-full rounded-full border border-gray-400 p-4 font-semibold cursor-pointer flex justify-between items-center"
            onClick={() => setDropdownOpen((v) => !v)}
          >
            {selected}
            <span className="ml-2">▼</span>
          </button>
          <ul
            className={`absolute left-0 mt-1 w-full rounded-xl shadow-lg bg-white border border-gray-200 overflow-hidden z-10
              ${dropdownOpen ? "animate-growDown" : "hidden"}
            `}
            style={{ transformOrigin: "top center" }}
          >
            {options.map((option) => (
              <li
                key={option}
                onClick={() => {
                  setSelected(option);
                  setDropdownOpen(false);
                }}
                className="px-4 py-3 hover:bg-amber-100 cursor-pointer font-semibold"
              >
                {option}
              </li>
            ))}
          </ul>
        </div>
        {/* Search bar */}
        <input
          type="text"
          placeholder="Keressen Debrecen városában!"
          className="col-span-20 lg:col-span-12 rounded-full border border-gray-400 p-4 font-medium"
          onClick={() => setMapOpen(true)}
          readOnly
        />
      </form>

      {mapOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-4 pb-8 relative w-[100vw] h-[60vh] sm:h-[95vh] max-w-[800px] max-h-[600px]">
            <div className="flex justify-between items-center mb-4">
              <span className="text-base font-semibold">Rajzolja be a keresett részt:</span>
              <button
                onClick={() => setMapOpen(false)}
                className="text-2xl text-gray-700 cursor-pointer"
                aria-label="Bezárás"
                type="button"
                style={{ fontWeight: 900, lineHeight: 1 }}
              >
                &#10005;
              </button>
            </div>
            <div
              id="mapbox-map"
              className="w-full h-[60%] md:h-[76%] cursor-pointer"
            />
            <Link
              href="/ingatlanok"
              className="mx-auto mt-18 w-[50%] bg-amber-300 hover:bg-amber-100 text-black font-bold py-2 rounded-xl cursor-pointer transition-transform duration-150 hover:scale-110 flex justify-center items-center text-center"
            >
              Keresés
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}