'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Gallery Component
function GallerySection() {
  const [startIndex, setStartIndex] = useState(0)
  const galleryImages = [
    {
      src: "https://images.unsplash.com/photo-1626006846694-f0852fa032f1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHN0cmVldCUyMGxpZ2h0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
      alt: "Stadium LED Lighting System - Day View"
    },
    {
      src: "https://images.unsplash.com/photo-1565199975350-a723a63c053f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHN0cmVldCUyMGxpZ2h0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
      alt: "High Mast LED Sports Lights - Night View"
    },
    {
      src: "https://images.unsplash.com/photo-1762445964939-123200d655ee?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c3RhZGl1bSUyMG5pZ2h0fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=500",
      alt: "Professional Stadium Lighting - Evening View"
    },
    {
      src: "https://plus.unsplash.com/premium_photo-1714618981462-1bb744625cc8?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHN0YWRpdW0lMjBuaWdodHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500",
      alt: "LED Stadium Light 4"
    },
    {
      src: "https://images.unsplash.com/photo-1738702394504-26e21239a480?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687",
      alt: "LED Stadium Light 5"
    }
  ]

  // Get 3 images starting from startIndex, wrap around
  const visibleImages = [
    galleryImages[startIndex % galleryImages.length],
    galleryImages[(startIndex + 1) % galleryImages.length],
    galleryImages[(startIndex + 2) % galleryImages.length]
  ]

  const nextImages = () => {
    setStartIndex((prev) => (prev + 1) % galleryImages.length)
  }
  const prevImages = () => {
    setStartIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <section className="py-16 px-8 bg-gray-50 ">
      <div className="max-w-[95%] mx-auto">
        {/* Gallery Container */}
        <div className="relative flex flex-row gap-8 justify-center items-center">
          {/* Left Arrow */}
          <button
            onClick={prevImages}
            className="absolute left-20 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-md shadow-lg transition-all duration-200 hover:scale-110 z-10"
            style={{marginLeft: '-48px'}}
          >
            <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          {/* Images */}
          {visibleImages.map((img, idx) => (
            <div key={idx} className="relative w-full h-[450px] bg-gray-200 overflow-hidden">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-all duration-500"
              />
            </div>
          ))}
          {/* Right Arrow */}
          <button
            onClick={nextImages}
            className="absolute right-20 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-md shadow-lg transition-all duration-200 hover:scale-110 z-10"
            style={{marginRight: '-48px'}}
          >
            <svg className="w-6 h-6 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello, I'm ${formData.firstName} ${formData.lastName}. Email: ${formData.email}. Phone: ${formData.phone}. Message: ${formData.message}`;
    const whatsappUrl = `https://wa.me/+966567046929?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Below Navbar */}
      <section className="pt-2 pb-2 px-8 bg-[#FFC]/20">
        <div className="max-w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[70vh]">
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-3xl lg:text-6xl font-extralight mb-8 text-gray-900 leading-tight">
                Lighting &<br />
                Electricals -<br />
                Saudi Arabia
              </h1>
            </div>
            
            {/* Right Content */}
            <div className="text-left lg:text-right">
              <p className="text-lg text-gray-600 leading-relaxed font-light">
                Optimal Light offers high-quality LED lighting products and solutions for various applications 
                across Saudi Arabia. Our range includes industrial, commercial, and specialized lighting options 
                available in all cities throughout the country.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Video Hero Section */}
      <section className="relative h-screen overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="https://cdn.pixabay.com/video/2024/07/13/220942_large.mp4" type="video/mp4" />
        </video>
        
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>
        
        {/* Text Overlay */}
        <div className="relative z-10 flex items-center justify-center h-full">
          <div className="text-center text-white px-8 max-w-4xl mx-auto">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-extralight mb-8 tracking-wider">
              ILLUMINATING
            </h2>
            <div className="w-32 h-px bg-white mx-auto mb-8"></div>
            <p className="text-xl md:text-2xl font-light opacity-90 max-w-2xl mx-auto">
              The Future of Saudi Arabia
            </p>
          </div>
        </div>
      </section>

      {/* Quote Section - Light Up Your Space */}
      <section className="py-0">
        <div className="w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 items-stretch min-h-screen">
            {/* Left Content - Title with Background */}
            <div 
              className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2940&q=80')`
              }}
            >
              <div className="text-center px-8 max-w-3xl">
                {/* Title */}
                <h2 className="text-4xl md:text-3xl lg:text-6xl font-extralight mb-6 text-white leading-tight text-left">
                  Light Up Your<br />
                  Space with Optimal<br />
                  Light
                </h2>
                <p className="text-xl md:text-2xl text-white/90 font-light max-w-2xl mx-auto text-left">
                  Premium LED solutions that transform your environment with perfect illumination
                </p>
                
                {/* Service Badge */}
                <div className="absolute top-8 right-8 bg-yellow-400 text-gray-900 px-6 py-4 rounded">
                  <div className="flex items-center space-x-2 mb-1">
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className="text-gray-900 text-sm">★</span>
                      ))}
                    </div>
                  </div>
                  <div className="text-2xl font-light">service</div>
                </div>
              </div>
            </div>
            
            {/* Right Content - Quote Form with Background */}
            <div 
              className="relative min-h-screen bg-cover bg-center flex items-center justify-center"
              style={{
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url('https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2940&q=80')`
              }}
            >
              <div className="bg-white/95 backdrop-blur-sm p-8  rounded-lg w-full max-w-md mx-8">
                <h3 className="text-3xl font-light mb-8 text-gray-900">Get a Quote</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">First name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Last name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName || ''}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email || ''}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm text-gray-600 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-none focus:border-gray-500"
                    placeholder="Tell us about your lighting needs..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gray-900 text-white py-4 font-light tracking-wider hover:bg-gray-800 transition-colors rounded"
                >
                  Get a Free Quote
                </button>
              </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section - Premium Wix Style */}
      <section className="py-32 px-8 bg-[#002E5D]/10">
        <div className="max-w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            {/* Left Content - Story Text */}
            <div className="space-y-8">
              {/* Section Label */}
              <div className="inline-block">
                <span className="text-sm font-medium text-white tracking-wider uppercase bg-[#002E5D] px-4 py-2">
                  About Optimal Light
                </span>
              </div>
              
              {/* Main Title */}
              <div>
                <h2 className="text-4xl md:text-3xl lg:text-6xl font-extralight text-gray-900 mb-6 leading-tight">
                  Our Story
                </h2>
                <div className="w-16 h-px bg-[#002E5D] mb-8"></div>
              </div>
              
              {/* Story Content */}
              <div className="space-y-6">
                <p className="text-lg text-gray-700 leading-relaxed font-light">
                  <span className="font-medium text-gray-900">OPTIMAL LIGHT</span> has successfully accomplished 
                  <span className="font-medium text-blue-600"> hundreds of LED lighting projects</span> in 
                  different regions of Saudi Arabia and neighboring countries.
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed font-light">
                  This includes Governmental Projects, Commercial Projects, Industrial Projects and so on. 
                  From down lights, Highbays, Flood lights, Street Lights to Sports lights and High mast lamps.
                </p>
                
                <p className="text-lg text-gray-700 leading-relaxed font-light">
                  Optimal Light covers a <span className="font-medium text-gray-900">wide range of quality products</span> for 
                  all lighting applications. We always strive to improve quality and services and are committed to 
                  <span className="font-medium text-blue-600"> imbibe the state of the art technology</span> in the industry.
                </p>
              </div>
              
            </div>
            
            {/* Right Content - Background Image */}
            <div className="relative">
              <div 
                className="h-[600px] bg-cover bg-center shadow-2xl"
                style={{
                  backgroundImage: `url('https://plus.unsplash.com/premium_photo-1681429767128-e451570160d7?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2069')`
                }}
              >
                {/* Quality Badge Overlay */}
                <div className="absolute top-8 left-8 bg-white/95 backdrop-blur-sm rounded-lg px-6 py-4 shadow-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">Premium Quality</div>
                      <div className="text-xs text-gray-600">ISO Certified</div>
                    </div>
                  </div>
                </div>
                
                {/* Experience Badge */}
                <div className="absolute bottom-8 right-8 bg-blue-600 text-white rounded-lg px-6 py-4 shadow-lg">
                  <div className="text-center">
                    <div className="text-2xl font-light">15+</div>
                    <div className="text-xs uppercase tracking-wider">Years</div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-100 rounded-full opacity-50"></div>
              <div className="absolute -top-6 -right-6 w-16 h-16 bg-yellow-100 rounded-full opacity-50"></div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Our Solutions Section */}
      <section className="py-32 w-full mx-auto bg-[#FFC]/20">
        <div className="mx-auto  lg:w-[82%] ">
          {/* Section Header */}
          <div className=" justify-around mx-auto mb-20">
            <div className="grid grid-cols-1 -mt-26 lg:grid-cols-2 items-center min-h-[50vh]">
              {/* Left Content */}
              <div>
                <h1 className="text-4xl md:text-3xl lg:text-6xl font-extralight mb-8 text-gray-900 leading-tight">
                  Our Solutions<br />
                </h1>
              </div>
              
              {/* Right Content */}
                <div className="text-left lg:text-right lg:flex lg:justify-end">
                  <p className="text-lg text-gray-600 leading-relaxed font-light">
                  Optimal Light offers high-quality LED lighting products and solutions for various applications 
                  across Saudi Arabia. Our range includes industrial, commercial, and specialized lighting options 
                  available in all cities throughout the country.
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center border-[#002E2D]/50 p-10">
            
            {/* Left Content */}
            <div>
              <div className="mb-12 ">
                <Link href="#" >
                <h2 className="text-3xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight">
                  LED SPORTS LIGHT<br />
                  LED HIGH MAST LAMPS -
                </h2>
                </Link>
                <div className="w-24 h-px bg-yellow-400 mb-8"></div>
                <p className="text-lg font-medium text-yellow-500 mb-8">
                  400-1500 WATTS
                </p>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <p className="font-medium">PHILIPS LUMILED LED</p>
                <p>DRIVER: MEANWELL /INVENTRONICS</p>
                <p>MOSO/ SOSEN</p>
                <p>EFFICIENCY: 150-160-190 LUMEN /WATT</p>
                <p>IP66 - IK 08-10</p>
                <p>100,000 HOURS LIFE TIME.</p>
              </div>
            </div>

            {/* Right Content - Stadium Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_66c78d83ec46453b96962fdff4723cd1~mv2.jpg/v1/fill/w_950,h_504,al_c,q_85,enc_avif,quality_auto/f388e9_66c78d83ec46453b96962fdff4723cd1~mv2.jpg"
                alt="LED Sports Lighting Stadium"
                width={600}
                height={400}
                className="w-full object-cover "
              />
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-12"></div>

          {/* LED Explosion Proof Lights Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-10 mt-32">
            {/* Left Content */}
            <div>
              <div className="mb-12">
                <Link href="#" >
                  <h3 className="text-4xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight ">
                    LED EXPLOSION PROOF LIGHTS
                  </h3>
                </Link>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <p className="font-medium">LED EXPLOSION PROOF LIGHTS</p>
                <p>Hazardous Location</p>
                <p>Flameproof Lights</p>
                <p className="mt-6 font-medium">RIGHBAY - FLOOD LIGHT - LINEAR</p>
                <p className="mt-6 font-medium">PHILIPS LUMILED LED</p>
                <p>DRIVER: MEANWELL /INVENTRONICS</p>
                <p>MOSO/ SOSEN</p>
                <p>EFFICIENCY: 130-140 LUMEN /WATT</p>
                <p>IP66 -IP67 - IK 08-10</p>
                <p>ZONE 1, ZONE 2, ZONE 21, ZONE 22</p>
                <p>ATEX & IECEx</p>
              </div>
            </div>

            {/* Right Content - Explosion Proof Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_acb13576c2fa4b81aa54f799e538f3a3~mv2.jpg/v1/fill/w_859,h_481,al_c,q_85,enc_avif,quality_auto/f388e9_acb13576c2fa4b81aa54f799e538f3a3~mv2.jpg"
                alt="LED Explosion Proof Lights"
                width={600}
                height={400}
                className="w-full object-cover "
              />
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-12"></div>

          {/* LED High Bay Lights Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-10 mt-32">
            {/* Left Content */}
            <div>
              <div className="mb-12">
                <Link href="#" >
                <h3 className="text-4xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight ">
                  LED HIGH BAY LIGHTS
                </h3>
                </Link>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <p className="text-lg font-medium text-yellow-500 mb-6">
                  185 LUMEN /WATT
                </p>
                <p className="font-medium">INDUSTRIAL APPLICATION</p>
                <p className="mt-6 font-medium">PHILIPS LUMILED LED</p>
                <p>DRIVER: SOSEN</p>
                <p>EFFICIENCY: 185 LUMEN /WATT</p>
                <p>IP65 -IP66</p>
                <p>100-277 VOLTAGE AC</p>
                <p>IK 08-10</p>
                <p>LIFE HOURS: 100,000 Hrs.</p>
              </div>
            </div>

            {/* Right Content - High Bay Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_1bc7e2dad74347e5addd1c65392ce0b1~mv2.jpg/v1/fill/w_916,h_486,al_c,q_85,enc_avif,quality_auto/f388e9_1bc7e2dad74347e5addd1c65392ce0b1~mv2.jpg"
                alt="LED High Bay Lights"
                width={600}
                height={400}
                className="w-full object-cover "
              />
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-12"></div>

          {/* LED Panel Light Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-10 mt-32">
            {/* Left Content */}
            <div>
              <div className="mb-12">
                <Link href="#"> 
                  <h3 className="text-4xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight ">
                    LED PANEL LIGHT
                  </h3>
                </Link>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <p className="text-lg font-medium text-yellow-500 mb-6">
                  120-130 LUMEN /WATT
                </p>
                <p className="font-medium">INDOOR OR OUTDOOR APPLICATION</p>
                <div className="bg-blue-900 text-white px-4 py-2 inline-block rounded">
                  60X60 60X120 30X120 CM
                </div>
                <p>IP20 / 40 / 44 / 65 /66</p>
                <p>EFFICIENCY: 120-130 LUMEN /WATT</p>
                <p>BACKLIT & EDGELIT /SLIM</p>
                <p>VOLTAGE: 100-277 AC / 220-240 AC</p>
                <p>HOSPITAL APPLICATION LIGHTS</p>
                <p>LIFE HOURS: 50,000 Hrs.</p>
              </div>
            </div>

            {/* Right Content - Panel Light Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_08dde6a69e1f408fbac117ef2c9f6195~mv2.jpg/v1/fill/w_998,h_529,al_c,q_85,enc_avif,quality_auto/f388e9_08dde6a69e1f408fbac117ef2c9f6195~mv2.jpg"
                alt="LED Panel Light"
                width={600}
                height={400}
                className="w-full object-cover "
              />
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-12"></div>

          {/* LED Down Light Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-10 mt-32">
            {/* Left Content */}
            <div>
              <div className="mb-12">
                <Link href="#"> 
                  <h3 className="text-4xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight ">
                    LED DOWN LIGHT
                  </h3>
                </Link>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <p className="font-medium">INDOOR OR OUTDOOR APPLICATION</p>
                <p>IP20 / 40 / 44 / 65</p>
                <p>EFFICIENCY: 90-130 LUMEN /WATT</p>
                <p>SMD - PANEL - ANTIGLARE COB</p>
                <p>DIMMABLE - 0-10 VOLT / DALI/TRIAC</p>
                <p>100-277 VOLTAGE AC</p>
                <p>LIFE HOURS: 50,000 Hrs.</p>
              </div>
            </div>

            {/* Right Content - Down Light Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_cf2498a73c6e436da60f1ad526c5b386~mv2.jpg/v1/fill/w_998,h_529,al_c,q_85,enc_avif,quality_auto/f388e9_cf2498a73c6e436da60f1ad526c5b386~mv2.jpg"
                alt="LED Down Light"
                width={600}
                height={400}
                className="w-full object-cover "
              />
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-12"></div>

          {/* LED Flood Light Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-10 mt-32">
            {/* Left Content */}
            <div>
              <div className="mb-12">
                <Link href="#"> 
                  <h3 className="text-4xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight ">
                    LED FLOOD LIGHT
                  </h3>
                </Link>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <p className="text-lg font-medium text-yellow-500 mb-6">
                  140-160 LUMEN /WATT
                </p>
                <p className="font-medium">INDOOR OR OUTDOOR APPLICATION</p>
                <p>IP65 IP66</p>
                <p>WATTS : 50 -500 WATTS</p>
                <p>PHILIPS LUMILED LED</p>
                <p>SOSEN /LIFUD</p>
                <p>100-277 VOLT AC</p>
                <p>LIFE HOURS: 100,000 Hrs.</p>
              </div>
            </div>

            {/* Right Content - Flood Light Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_5230252d019f471187a843830ab87119~mv2.jpg/v1/fill/w_998,h_529,al_c,q_85,enc_avif,quality_auto/f388e9_5230252d019f471187a843830ab87119~mv2.jpg"
                alt="LED Flood Light"
                width={600}
                height={400}
                className="w-full object-cover "
              />
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-12"></div>

          {/* LED Exit Sign & Emergency Light Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-10 mt-32">
            {/* Left Content */}
            <div>
              <div className="mb-12">
                <Link href="#"> 
                  <h3 className="text-4xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight ">
                    LED EXIT SIGN<br />
                    LED EMERGENCY LIGHT
                  </h3>
                </Link>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <p className="text-lg font-medium text-yellow-500 mb-6">
                  RED/GREEN - ARABIC & ENGLISH
                </p>
                <p className="font-medium">INDOOR OR OUTDOOR APPLICATION</p>
                <p>IP20 /IP40 / IP65</p>
                <p>LUMEN: 1000-1200 LM</p>
                <p>100-277 VOLT / 220-240 VOLT</p>
                <p>WALL - CEILING -</p>
              </div>
            </div>

            {/* Right Content - Exit Sign Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_c054f6b0dd524167b10e68cfc56444f6~mv2.jpg/v1/fill/w_1000,h_531,al_c,q_85,enc_avif,quality_auto/f388e9_c054f6b0dd524167b10e68cfc56444f6~mv2.jpg"
                alt="LED Exit Sign Emergency Light"
                width={600}
                height={400}
                className="w-full object-cover "
              />
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-12"></div>

          {/* LED Triproof Lamp Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-10 mt-32">
            {/* Left Content */}
            <div>
              <div className="mb-12">
                <Link href="#"> 
                  <h3 className="text-4xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight ">
                    LED TRIPROOF LAMP
                  </h3>
                </Link>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <p className="text-lg font-medium text-yellow-500 mb-6">
                  20-80 WATTS
                </p>
                <p className="font-medium">INDOOR OR OUTDOOR APPLICATION</p>
                <p>IP65 & IP66</p>
                <p>LUMEN: 150 LUMEN/WATT</p>
                <p>100-277 VOLT / 220-240 VOLT</p>
                <p>WALL - CEILING - PENDANT</p>
                <p>LIFE HOURS: 50,000 - 100,000 HRS</p>
                <p>60 CM - 120 CM - 150 CM</p>
                <p>EMERGENCY - 0-10V - DALI OPTIONS.</p>
              </div>
            </div>

            {/* Right Content - Triproof Lamp Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_8da48900964b4d31af396f768091b0e2~mv2.jpg/v1/fill/w_1000,h_531,al_c,q_85,enc_avif,quality_auto/f388e9_8da48900964b4d31af396f768091b0e2~mv2.jpg"
                alt="LED Triproof Lamp"
                width={600}
                height={400}
                className="w-full object-cover "
              />
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-12"></div>

          {/* LED Street Light Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-10 mt-32">
            {/* Left Content */}
            <div>
              <div className="mb-12">
                <Link href="#">
                  <h3 className="text-4xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight ">
                    LED STREET LIGHT
                  </h3>
                </Link>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <p className="text-lg font-medium text-yellow-500 mb-6">
                  50 - 200 WATTS
                </p>
                <p className="font-medium">STREET - OUTDOOR APPLICATION</p>
                <p>P66</p>
                <p>LUMEN: 150-190 LUMEN/WATT</p>
                <p>100-277 VOLT</p>
                <p>PHILIPS LUMILED LED</p>
                <p>LIFE HOURS: 100,000 HRS</p>
                <p>EMERGENCY - 0-10V - DALI OPTIONS.</p>
              </div>
            </div>

            {/* Right Content - Street Light Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_f63aac2c163945cb8c93e5cb81c2e3d4~mv2.jpg/v1/fill/w_1000,h_531,al_c,q_85,enc_avif,quality_auto/f388e9_f63aac2c163945cb8c93e5cb81c2e3d4~mv2.jpg"
                alt="LED Street Light"
                width={600}
                height={400}
                className="w-full object-cover "
              />
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-12"></div>

          {/* Solar Street Light / Solar Flood Light Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-10 mt-32">
            {/* Left Content */}
            <div>
              <div className="mb-12">
                <Link href="#"> 
                <h3 className="text-3xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight ">
                  SOLAR STREET LIGHT / SOLAR FLOOD LIGHT
                </h3>
                </Link>
              </div>
              
              <div className="space-y-4 text-gray-700">
                <p className="text-lg font-medium text-yellow-500 mb-6">
                  50-500 WATTS
                </p>
                <p className="font-medium">ALL IN ONE OR STAND ALONE</p>
                <p>IP65 &IP66</p>
                <p>LUMEN: 180 LUMEN/WATT</p>
                <p>LIFE HOURS : 50,000-100,000 HRS</p>
              </div>
            </div>

            {/* Right Content - Solar Light Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_cfd1acda310e49ddbaa2484576981d01~mv2.jpeg/v1/fill/w_1280,h_679,al_c,q_85,enc_avif,quality_auto/f388e9_cfd1acda310e49ddbaa2484576981d01~mv2.jpeg"
                alt="Solar Street Light / Solar Flood Light"
                width={600}
                height={400}
                className="w-full object-cover "
              />
            </div>
          </div>

          <div className="w-full h-px bg-gray-200 my-12"></div>

          {/* ALFANAR Products Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center p-10 mt-32">
            {/* Left Content */}
            <div>
              <div className="mb-12">
                <Link href="#"> 
                  <h3 className="text-3xl md:text-3xl font-semibold text-gray-900 mb-6 leading-tight">
                    ALFANAR ELECTRICAL PRODUCTS
                  </h3>
                </Link>
              </div>
              
              <div className="space-y-3 text-gray-700">
                <p>• ALFANAR SWITCHES & SOCKETS</p>
                <p>• RCD SOCKETS</p>
                <p>• WEATHERPROOF ENCLOSURES</p>
                <p>• ALFANAR LOAD CENTERS</p>
                <p>• ALFANAR MCB MCCB RCBO</p>
                <p>• ALFANAR WIRES</p>
                <p>• ALFANAR CABLES</p>
                <p>• ALFANAR METAL ENCLOSURES</p>
                <p>• ALFANAR SWITCH BOXES</p>
                <p>• ALFANAR JUNCTION BOXES</p>
                <p>• ALFANAR EXTENSION CORD AUDIO VEDOE DOOR KIT</p>
                <p>• ALFANAR OTHER PRODUCTS</p>
              </div>
            </div>

            {/* Right Content - ALFANAR Products Image */}
            <div className="relative">
              <Image 
                src="https://static.wixstatic.com/media/f388e9_f83b1804b8174be48501280040d395a7~mv2.jpg/v1/fill/w_975,h_517,al_c,q_85,enc_avif,quality_auto/f388e9_f83b1804b8174be48501280040d395a7~mv2.jpg"
                alt="ALFANAR Electrical Products"
                width={600}
                height={400}
                className="w-full object-cover"
              />
            </div>
          </div>
            
        </div>
      </section>

      {/* Applications Gallery Section */}
      <section className="py-0">
        <div className="w-full">
          {/* Title Section */}
          <div className="bg-[#002E5D] py-16 px-8">
            <div className="max-w-[85%] mx-auto">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight text-white leading-tight">
                Optimal Light<br />
                Projects KSA -
              </h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
            {/* Hospital */}
            <div className="group relative overflow-hidden h-80">
              <Image
                src="https://images.unsplash.com/photo-1597793583615-f60dd57045b2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687"
                alt="Hospital LED Lighting"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl md:text-3xl font-light text-white tracking-wider">HOSPITALS</h3>
              </div>
            </div>

            {/* Factory */}
            <div className="group relative overflow-hidden h-80">
              <Image
                src="https://images.unsplash.com/photo-1496247749665-49cf5b1022e9?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZmFjdG9yeXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=500"
                alt="Factory Industrial LED Lighting"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl md:text-3xl font-light text-white tracking-wider">FACTORIES</h3>
              </div>
            </div>

            {/* Warehouse */}
            <div className="group relative overflow-hidden h-80">
              <Image
                src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80"
                alt="Warehouse LED High Bay Lighting"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl md:text-3xl font-light text-white tracking-wider">WAREHOUSES</h3>
              </div>
            </div>

            {/* Hotels */}
            <div className="group relative overflow-hidden h-80">
              <Image
                src="https://images.unsplash.com/photo-1711743266323-5badf42d4797?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
                alt="Hotel LED Lighting"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl md:text-3xl font-light text-white tracking-wider">HOTELS</h3>
              </div>
            </div>

            {/* Sports Grounds */}
            <div className="group relative overflow-hidden h-80">
              <Image
                src="https://images.unsplash.com/photo-1679391029864-d46f366a456b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170"
                alt="Sports Stadium LED Lighting"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl md:text-3xl font-light text-white tracking-wider">SPORTS GROUNDS</h3>
              </div>
            </div>

            {/* Airports */}
            <div className="group relative overflow-hidden h-80">
              <Image
                src="https://images.unsplash.com/photo-1689166373404-550dbcc7c1fd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1688"
                alt="Airport LED Lighting"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-all duration-500"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-2xl md:text-3xl font-light text-white tracking-wider">AIRPORTS</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-8 bg-[#002E5D]">
        <div className="max-w-7xl mx-auto">
            <div className="w-full">
              <Image 
                src={'https://static.wixstatic.com/media/f388e9_db25c5cec43c44ac8a7684d0b6817f49~mv2.png/v1/fill/w_833,h_168,al_c,lg_1,q_85,enc_avif,quality_auto/f388e9_db25c5cec43c44ac8a7684d0b6817f49~mv2.png'}
                alt="Client Logo"
                width={833}
                height={168}
                className="w-full h-auto object-contain"
              />
            </div>
        </div>
      </section>

      {/* Gallery Section - LED Sports Lights */}
      <GallerySection />

      {/* Premium Contact Section - Wix Style */}
      <section className="py-20 px-8 bg-[#002E5D]">
        <div className="max-w-[85%] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            
            {/* Left Side - Contact Info */}
            <div className="text-white">
              <h2 className="text-5xl md:text-6xl font-light mb-4 text-yellow-400 leading-tight">
                Contact<br />
                Optimal Light.
              </h2>
              
              <div className="mt-12 space-y-6">
                <div className="flex items-center space-x-4">
                  <span className="text-lg font-light">+966567046929</span>
                  <a 
                    href="https://wa.me/+966567046929"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-500 text-white px-6 py-2 text-sm font-medium tracking-wide hover:bg-green-600 transition-all duration-300"
                  >
                    Connect via WhatsApp
                  </a>
                </div>
                
                <div className="text-lg font-light">
                  <a 
                  href="mailto:jamsheera@optimallisght.sa"
                  className="hover:text-yellow-400 transition-colors duration-300"
                  >
                  jamsheera@optimallisght.sa
                  </a>
                </div>
              </div>
              
              <div className="mt-16 space-y-2 text-gray-300">
                <p className="text-sm font-medium tracking-wide">OPTIMAL LIGHT SAUDI ARABIA</p>
                <p className="text-sm">HO. King Abdul Azeez Street</p>
                <p className="text-sm">Dammam - Kingdom of Saudi Arabia.</p>
              </div>
            </div>
            
            {/* Right Side - Navigation Links */}
            <div className="text-white flex justify-end">
              <div className="space-y-8">
                <div>
                  <h3 className="text-lg font-medium tracking-wide mb-4 text-gray-300">LED LIGHTS</h3>
                  <div className="space-y-2 text-sm">
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">LED DOWN LIGHTS</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">LED GU10 SPOTLIGHT</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">DOWN LIGHTS</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">LED BULBS</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">LED TUBES</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">LED PANEL LIGHT</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">EXIT/EMERGENCY</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">HIGH BAY</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">FLOOD LIGHTS</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">STREET LIGHTS</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">SOLAR LIGHTS</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">STRIP LIGHTS</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">INDUSTRIAL LIGHTS</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">SPORTS LIGHTS</p>
                    <p className="hover:text-yellow-400 cursor-pointer transition-colors">EXPLOSION PROOF ATEX</p>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium tracking-wide mb-4 text-gray-300">ALFANAR</h3>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
}