"use client";
import React, { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

const ADMIN_EMAIL = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD;
const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

export default function AdminPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [status, setStatus] = useState("Eladó");
  const [type, setType] = useState("Lakás");
  const [images, setImages] = useState<File[]>([]);
  const [address, setAddress] = useState("");
  const [msg, setMsg] = useState("");
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const handleLogin = () => {
    if (email === ADMIN_EMAIL && pw === ADMIN_PASSWORD) setSignedIn(true);
    else setMsg("Hibás email vagy jelszó");
  };

  const geocode = async (address: string) => {
    setMsg("Cím keresése...");
    try {
      const res = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(address)}.json?access_token=${MAPBOX_TOKEN}`
      );
      const data = await res.json();
      if (data.features && data.features.length > 0) {
        const [lng, lat] = data.features[0].center;
        setCoords({ lat, lng });
        setMsg("Cím megtalálva!");
      } else {
        setCoords(null);
        setMsg("Nem található ilyen cím.");
      }
    } catch {
      setCoords(null);
      setMsg("Hiba a cím keresésekor.");
    }
  };

  const handleUpload = async () => {
    setMsg("");
    if (!coords) return setMsg("Adj meg egy címet és keresd meg a térképen!");
    if (!images.length) return setMsg("Tölts fel képet!");

    // Upload images
    const urls: string[] = [];
    for (const file of images) {
      const filePath = `${Date.now()}-${file.name}`;
      const { error } = await supabase.storage.from("images").upload(filePath, file);
      if (error) return setMsg("Hiba a képfeltöltésnél");
      const { data } = supabase.storage.from("images").getPublicUrl(filePath);
      urls.push(data.publicUrl);
    }

    // Save listing
    const { error } = await supabase.from("listings").insert([
      { status, type, image_urls: urls, lat: coords.lat, lng: coords.lng }
    ]);
    if (error) return setMsg("Hiba a mentésnél");
    setMsg("Sikeres feltöltés!");
    setImages([]);
    setAddress("");
    setCoords(null);
  };

  if (!signedIn) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 100 }}>
        <h2>Admin bejelentkezés</h2>
        <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} style={{ margin: 5 }} />
        <input placeholder="Jelszó" type="password" value={pw} onChange={e => setPw(e.target.value)} style={{ margin: 5 }} />
        <button onClick={handleLogin} style={{ margin: 5 }}>Belépés</button>
        {msg && <div style={{ color: "red" }}>{msg}</div>}
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 540, margin: "50px auto", display: "flex", flexDirection: "column", gap: 12 }}>
      <h2>Kép feltöltés</h2>
      <select className="cursor-pointer border" value={status} onChange={e => setStatus(e.target.value)} style={{ margin: 5 }}>
        <option value="Eladó" className="cursor-pointer">Eladó</option>
        <option value="Kiadó">Kiadó</option>
      </select>
      <select className="cursor-pointer border" value={type} onChange={e => setType(e.target.value)} style={{ margin: 5 }}>
        <option value="Lakás">Lakás</option>
        <option value="Ház">Ház</option>
        <option value="Garázs">Garázs</option>
      </select>
      <input className="border cursor-pointer" type="file" accept="image/*" multiple onChange={e => setImages(Array.from(e.target.files || []))} style={{ margin: 5 }} />
      <input
        className="border"
        placeholder="Cím"
        value={address}
        onChange={e => setAddress(e.target.value)}
        style={{ margin: 5 }}
      />
      <button className="cursor-pointer border" onClick={() => geocode(address)} disabled={!address} style={{ margin: 5 }}>Cím keresése</button>
      {coords && (
        <div style={{ margin: 5 }}>
          Koordináták: {coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}
        </div>
      )}
      <button className="cursor-pointer border" onClick={handleUpload} disabled={!images.length || !coords}>Feltöltés</button>
      {msg && <div>{msg}</div>}
    </div>
  );
}