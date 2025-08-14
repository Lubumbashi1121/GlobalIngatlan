"use client";
import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface Listing {
  id: number;
  status: string;
  type: string;
  image_urls: string[];
  lat: number;
  lng: number;
}

export default function Ingatlanok() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchListings = async () => {
      setLoading(true);
      const { data, error } = await supabase.from("listings").select("*");
      if (error) {
        setListings([]);
      } else {
        setListings(data || []);
      }
      setLoading(false);
    };
    fetchListings();
  }, []);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-6">Ingatlanok</h1>
      {loading ? (
        <div>Betöltés...</div>
      ) : listings.length === 0 ? (
        <div>Nincs elérhető ingatlan.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listings.map(listing => (
            <div key={listing.id} className="border rounded-lg p-4 shadow hover:shadow-lg transition">
              <div className="mb-2 text-lg font-semibold">{listing.status} - {listing.type}</div>
              <div className="flex flex-wrap gap-2 mb-2">
                {listing.image_urls && listing.image_urls.length > 0
                  ? listing.image_urls.map((url, i) => (
                      <img
                        key={i}
                        src={url}
                        alt={`Ingatlan kép ${i + 1}`}
                        className="w-40 h-32 object-cover rounded"
                      />
                    ))
                  : <div className="text-gray-400 italic">Nincs kép</div>}
              </div>
              <div className="text-sm text-gray-600">Koordináták: {listing.lat}, {listing.lng}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}