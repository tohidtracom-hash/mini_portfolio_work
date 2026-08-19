import React, { useState } from 'react';
import { Phone, Mail, MapPin, Star } from 'lucide-react';

export default function MiniPortfolio() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [categoryFilter, setCategoryFilter] = useState('all');

  const portfolioData = [
    { id: 1, title: "Mehendi Brushes", category: "supplies", desc: "Premium Organic Cones", color: "bg-amber-500" },
    { id: 2, title: "Red & White Nails", category: "nails", desc: "Heart & Wings Design", color: "bg-rose-500" },
    { id: 3, title: "Bridal Mehendi", category: "mehendi", desc: "Full Hand Intricate", color: "bg-orange-600" },
    { id: 4, title: "Festival Mehendi", category: "mehendi", desc: "Beautiful Detailed", color: "bg-red-600" },
    { id: 5, title: "Premium Mehendi", category: "mehendi", desc: "Bridal Design", color: "bg-pink-600" },
    { id: 6, title: "Workspace", category: "supplies", desc: "Professional Setup", color: "bg-yellow-500" },
    { id: 7, title: "Red Gold Nails", category: "nails", desc: "Sparkle & Shine", color: "bg-orange-500" },
    { id: 8, title: "Pink Mehendi Nails", category: "nails", desc: "Elegant Trend", color: "bg-pink-500" },
    { id: 9, title: "Maroon Gold Art", category: "nails", desc: "Clint's Favorite", color: "bg-red-700" },
    { id: 10, title: "Gradient Mehendi", category: "mehendi", desc: "Ombre with Nails", color: "bg-gradient-to-br from-red-500 to-pink-600" },
    { id: 11, title: "Bridal Bliss", category: "mehendi", desc: "Complete Hand Art", color: "bg-pink-700" },
    { id: 12, title: "Floral Nails", category: "nails", desc: "KABHI JO MAIN Theme", color: "bg-rose-600" }
  ];

  const filteredData = categoryFilter === 'all' ? portfolioData : portfolioData.filter(item => item.category === categoryFilter);

  return (
    <div className="w-full min-h-screen bg-slate-950 text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-slate-950/95 backdrop-blur border-b border-pink-500/20 p-4">
        <h1 className="text-3xl font-black text-center bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent">
          Mini's Mehendi & Nail ✨
        </h1>
      </div>

      {/* Hero */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-950 py-12 px-4 text-center">
        <h2 className="text-4xl font-black mb-4">Transform Your Beauty</h2>
        <p className="text-gray-300 mb-6">Mehendi • Nail Art • Bridal Packages</p>
        <div className="flex flex-wrap gap-3 justify-center">
          <a href="tel:+919046822556" className="bg-pink-600 hover:bg-pink-700 px-6 py-2 rounded-full font-bold">📞 Call</a>
          <a href="https://instagram.com/mehendi_nails_by_minii" className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-full font-bold">📱 Instagram</a>
        </div>
      </div>

      {/* Portfolio */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-black text-center mb-8 text-pink-300">Our Portfolio</h3>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-4 py-2 rounded-full font-bold transition ${categoryFilter === 'all' ? 'bg-pink-600' : 'bg-slate-800'}`}
          >
            All
          </button>
          <button
            onClick={() => setCategoryFilter('mehendi')}
            className={`px-4 py-2 rounded-full font-bold transition ${categoryFilter === 'mehendi' ? 'bg-pink-600' : 'bg-slate-800'}`}
          >
            Mehendi
          </button>
          <button
            onClick={() => setCategoryFilter('nails')}
            className={`px-4 py-2 rounded-full font-bold transition ${categoryFilter === 'nails' ? 'bg-pink-600' : 'bg-slate-800'}`}
          >
            Nails
          </button>
          <button
            onClick={() => setCategoryFilter('supplies')}
            className={`px-4 py-2 rounded-full font-bold transition ${categoryFilter === 'supplies' ? 'bg-pink-600' : 'bg-slate-800'}`}
          >
            Supplies
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {filteredData.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => setSelectedImage(idx)}
              className={`${item.color} h-40 rounded-lg flex flex-col justify-end p-3 text-white group hover:scale-105 transition cursor-pointer`}
            >
              <p className="font-bold text-sm">{item.title}</p>
              <p className="text-xs opacity-80">{item.desc}</p>
            </button>
          ))}
        </div>

        {/* Selected Item Detail */}
        {filteredData[selectedImage] && (
          <div className="bg-slate-900 border border-pink-500/30 rounded-xl p-6 mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`${filteredData[selectedImage].color} h-64 rounded-lg flex items-center justify-center`}>
                <p className="text-6xl opacity-30">✨</p>
              </div>
              <div>
                <h4 className="text-3xl font-black text-pink-300 mb-3">{filteredData[selectedImage].title}</h4>
                <p className="text-gray-300 mb-4">{filteredData[selectedImage].desc}</p>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <a href="https://instagram.com/mehendi_nails_by_minii" className="bg-pink-600 hover:bg-pink-700 px-6 py-2 rounded-lg font-bold inline-block">
                  Book Now →
                </a>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Services */}
      <div className="bg-slate-900/50 py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-black text-center mb-8 text-pink-300">Services</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-800 border border-pink-500/30 rounded-lg p-4 text-center">
              <p className="text-4xl mb-2">✨</p>
              <p className="font-bold">Mehendi</p>
              <p className="text-xs text-gray-400">Custom Design</p>
            </div>
            <div className="bg-slate-800 border border-pink-500/30 rounded-lg p-4 text-center">
              <p className="text-4xl mb-2">💅</p>
              <p className="font-bold">Nail Art</p>
              <p className="text-xs text-gray-400">₹299+</p>
            </div>
            <div className="bg-slate-800 border border-pink-500/30 rounded-lg p-4 text-center">
              <p className="text-4xl mb-2">💒</p>
              <p className="font-bold">Bridal</p>
              <p className="text-xs text-gray-400">Full Package</p>
            </div>
            <div className="bg-slate-800 border border-pink-500/30 rounded-lg p-4 text-center">
              <p className="text-4xl mb-2">🎉</p>
              <p className="font-bold">Events</p>
              <p className="text-xs text-gray-400">Quick Turn</p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <h3 className="text-3xl font-black text-center mb-8 text-pink-300">Reviews</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900 border border-pink-500/30 rounded-lg p-4">
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-gray-300 mb-2">"Beautiful mehendi work! Very professional."</p>
            <p className="font-bold text-pink-300">— Priya</p>
          </div>
          <div className="bg-slate-900 border border-pink-500/30 rounded-lg p-4">
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-gray-300 mb-2">"Best nail artist in town!"</p>
            <p className="font-bold text-pink-300">— Ananya</p>
          </div>
          <div className="bg-slate-900 border border-pink-500/30 rounded-lg p-4">
            <div className="flex gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </div>
            <p className="text-sm text-gray-300 mb-2">"Amazing designs & execution!"</p>
            <p className="font-bold text-pink-300">— Shreya</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-gradient-to-r from-pink-600/30 to-rose-600/30 border-y border-pink-500/50 py-12 px-4 my-8">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-black mb-4">Book Appointment Now! 💫</h3>
          <p className="text-gray-300 mb-6">Limited slots • Premium quality guaranteed</p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a href="tel:+919046822556" className="bg-pink-600 hover:bg-pink-700 px-6 py-2 rounded-full font-bold">📞 Call</a>
            <a href="mailto:miniartgallary@gmail.com" className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-full font-bold">📧 Email</a>
            <a href="https://instagram.com/mehendi_nails_by_minii" className="bg-gradient-to-r from-pink-600 to-purple-600 px-6 py-2 rounded-full font-bold">📱 DM</a>
          </div>
        </div>
      </div>

      {/* Contact */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="bg-slate-900 border border-pink-500/30 rounded-xl p-6">
          <h3 className="text-2xl font-black text-pink-300 mb-6">Contact Info</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex gap-3">
              <Phone className="w-6 h-6 text-pink-400" />
              <div>
                <p className="font-bold">Call</p>
                <a href="tel:+919046822556" className="text-pink-300">+91 90468 22556</a>
              </div>
            </div>
            <div className="flex gap-3">
              <Mail className="w-6 h-6 text-pink-400" />
              <div>
                <p className="font-bold">Email</p>
                <a href="mailto:miniartgallary@gmail.com" className="text-pink-300">miniartgallary@gmail.com</a>
              </div>
            </div>
            <div className="flex gap-3">
              <MapPin className="w-6 h-6 text-pink-400" />
              <div>
                <p className="font-bold">Location</p>
                <p className="text-gray-300">Rampurhat, West Bengal</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-pink-500/20 py-8 px-4 text-center">
        <p className="text-gray-400">© 2024 Mini's Mehendi & Nail</p>
        <p className="text-sm text-gray-500">✨ Crafted with Love & Artistry ✨</p>
      </footer>
    </div>
  );
}
