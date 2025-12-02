import { useState, useEffect } from 'react';

function App() {
  const [isVisible, setIsVisible] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    breed: '',
    date: '',
    time: '',
    notes: ''
  });

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll('[id^="section-"]').forEach((section) => {
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your booking request! We\'ll contact you shortly.');
    setFormData({ name: '', email: '', phone: '', breed: '', date: '', time: '', notes: '' });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section - High Contrast Split Layout */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-warmBlack">
        {/* Decorative background elements */}
        <div className="absolute inset-0 overflow-hidden">
          {/* Geometric shapes for visual interest */}
          <div className="absolute top-20 left-20 w-32 h-32 border-4 border-butter/20 rotate-12"></div>
          <div className="absolute bottom-40 left-40 w-24 h-24 bg-terracotta/10 rounded-full"></div>
          <div className="absolute top-1/3 right-1/3 w-16 h-16 border-4 border-cream/10 rotate-45"></div>
          
          {/* Paw prints scattered */}
          <svg className="absolute top-32 left-1/4 w-10 h-10 text-butter/20 animate-wiggle" viewBox="0 0 60 60" fill="currentColor">
            <path d="M30 25c-2.2 0-4-1.8-4-4s1.8-4 4-4 4 1.8 4 4-1.8 4-4 4zm-8 3c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm16 0c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm-12 4c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3zm8 0c-1.7 0-3-1.3-3-3s1.3-3 3-3 3 1.3 3 3-1.3 3-3 3z"/>
          </svg>
        </div>

        <div className="container mx-auto px-6 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
            {/* Left Column - Content */}
            <div>
              {/* Small eyebrow badge */}
              <div className="inline-block mb-6 px-4 py-2 bg-butter rotate-[-2deg]">
                <p className="text-xs font-bold tracking-widest uppercase text-warmBlack">Est. 2023</p>
              </div>
              
              {/* Massive display headline */}
              <h1 className="font-display font-black text-6xl sm:text-7xl lg:text-8xl leading-[0.95] text-cream mb-6 tracking-tight">
                Tidy Ted's
                <br />
                <span className="relative inline-block">
                  <span className="relative z-10 text-cream">Dog</span>
                  <span className="absolute -bottom-2 left-0 w-full h-5 bg-butter -rotate-1"></span>
                </span>{' '}
                <span className="text-terracotta">Grooming</span>
              </h1>

              {/* Tagline */}
              <p className="text-xl sm:text-2xl font-display font-semibold mb-8 text-cream/90 max-w-lg italic leading-relaxed border-l-4 border-butter pl-6">
                Where every pup gets the royal treatment—from scruff to fluff in one afternoon
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <a
                  href="#contact"
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-warmBlack bg-butter overflow-hidden transition-all duration-300 hover:scale-105 hover:rotate-[-1deg] border-4 border-butter"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Book Your Pup
                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-terracotta transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                </a>
                
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-cream bg-transparent border-4 border-cream hover:bg-cream hover:text-warmBlack transition-all duration-300 hover:scale-105 hover:rotate-[1deg]"
                >
                  View Pricing
                </a>
              </div>

              {/* Trust badges */}
              <div className="flex flex-wrap gap-6 text-cream/70 text-sm">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-butter" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">Certified Groomers</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-butter" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-medium">500+ Happy Dogs</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-butter" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium">All-Natural Products</span>
                </div>
              </div>
            </div>

            {/* Right Column - Image Placeholder */}
            <div className="relative lg:block">
              {/* Decorative border frame */}
              <div className="absolute -inset-4 border-4 border-butter rotate-2 hidden lg:block"></div>
              <div className="absolute -inset-4 border-4 border-terracotta -rotate-2 hidden lg:block"></div>
              
              {/* Image container */}
              <div className="relative bg-clay border-4 border-cream overflow-hidden aspect-[4/5] group">
                {/* Main dog image */}
                <img 
                  src="/groomer.jpg" 
                  alt="Professionally groomed dog" 
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Gradient overlay for better text visibility if needed */}
                <div className="absolute inset-0 bg-gradient-to-t from-warmBlack/20 to-transparent"></div>

                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-butter rotate-45"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 border-4 border-terracotta -rotate-12"></div>
              </div>

              {/* Floating badge */}
              <div className="absolute -bottom-6 -left-6 bg-terracotta border-4 border-warmBlack px-6 py-4 rotate-[-5deg] hidden lg:block">
                <p className="font-display text-3xl font-black text-cream">2+ Years</p>
                <p className="text-cream/90 text-sm font-bold">Experience</p>
              </div>
            </div>
          </div>
        </div>

        {/* Wave separator at bottom */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1440 120" fill="none" className="w-full h-auto">
            <path d="M0,64 C360,20 720,20 1080,64 C1260,86 1350,100 1440,100 L1440,120 L0,120 Z" fill="#FFF8E8"/>
          </svg>
        </div>
      </section>

      {/* About Section - Asymmetric Layout */}
      <section
        id="section-about"
        className={`py-32 bg-cream transition-all duration-1000 ${
          isVisible['section-about'] ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Section label */}
            <div className="inline-block mb-8 px-5 py-2 bg-clay/20 rotate-[-1deg]">
              <p className="text-sm font-bold tracking-widest uppercase text-warmBlack">Our Story</p>
            </div>

            <div className="grid lg:grid-cols-5 gap-12 mb-20">
              {/* Large heading column */}
              <div className="lg:col-span-2">
                <h2 className="font-display font-black text-5xl lg:text-6xl leading-tight text-warmBlack sticky top-8">
                  Making tails wag since 2023
                </h2>
              </div>

              {/* Content column */}
              <div className="lg:col-span-3 space-y-6">
                <p className="text-xl leading-relaxed text-warmBlack/80">
                  What started in Ted's garage with one grooming table and a dream has grown into the neighbourhood's favourite spot for pampered pups. We're not a corporate chain—we're your neighbours who happen to be obsessed with dogs.
                </p>
                <p className="text-xl leading-relaxed text-warmBlack/80">
                  Every snip, every bath, every belly rub is done with genuine care. Your dog isn't just another appointment—they're the star of our day. We use gentle techniques, premium products, and a whole lot of patience to make sure even the wiggliest puppies leave looking (and feeling) fantastic.
                </p>
                
                {/* Signature */}
                <div className="pt-8">
                  <div className="font-display text-4xl text-warmBlack italic">Ted & Team</div>
                  <div className="w-32 h-1 bg-butter mt-2"></div>
                </div>
              </div>
            </div>

            {/* Value cards - playful layout */}
            <div className="grid md:grid-cols-3 gap-6">
              {/* Card 1 - rotated slightly */}
              <div className="bg-white p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:rotate-[-2deg] rotate-[1deg] border-4 border-warmBlack">
                <div className="w-16 h-16 bg-terracotta rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-cream" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl font-bold mb-3 text-warmBlack">Certified Care</h3>
                <p className="text-warmBlack/70 leading-relaxed">All-natural products, gentle handling, and certified groomers who treat your pup like their own.</p>
              </div>

              {/* Card 2 */}
              <div className="bg-white p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:rotate-[2deg] rotate-[-1deg] border-4 border-warmBlack">
                <div className="w-16 h-16 bg-butter rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-warmBlack" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl font-bold mb-3 text-warmBlack">50+ Years Experience</h3>
                <p className="text-warmBlack/70 leading-relaxed">Our team's combined expertise means your dog is in the most capable (and loving) hands.</p>
              </div>

              {/* Card 3 */}
              <div className="bg-white p-8 shadow-xl hover:shadow-2xl transition-all duration-300 hover:rotate-[-2deg] rotate-[1deg] border-4 border-warmBlack">
                <div className="w-16 h-16 bg-sage rounded-full flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-cream" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl font-bold mb-3 text-warmBlack">No Rush Policy</h3>
                <p className="text-warmBlack/70 leading-relaxed">We take our time. Every dog gets individual attention without being rushed or stressed.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section - NEW */}
      <section
        id="section-services"
        className={`py-32 bg-white transition-all duration-1000 ${
          isVisible['section-services'] ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-20">
              <div className="inline-block mb-6 px-5 py-2 bg-clay/20 rotate-[1deg]">
                <p className="text-sm font-bold tracking-widest uppercase text-warmBlack">What We Do</p>
              </div>
              <h2 className="font-display font-black text-6xl lg:text-7xl leading-tight text-warmBlack mb-6">
                Our Grooming<br />
                <span className="text-terracotta">Services</span>
              </h2>
              <p className="text-xl text-warmBlack/70 max-w-2xl mx-auto">
                Professional care tailored to your pup's unique needs
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-3 gap-8">
              {/* Service 1 - Bathing */}
              <div className="bg-sage/10 border-4 border-warmBlack p-8 hover:shadow-xl transition-all duration-300 rotate-[-1deg] hover:rotate-0">
                <div className="w-20 h-20 bg-butter border-4 border-warmBlack flex items-center justify-center mb-6 rotate-12 group-hover:rotate-0 transition-transform">
                  <svg className="w-10 h-10 text-warmBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl font-bold mb-4 text-warmBlack">Bathing</h3>
                <p className="text-warmBlack/80 mb-6 leading-relaxed">
                  Gentle and thorough bathing services using high-quality shampoos. We ensure your dog is clean, fresh, and ready to shine with a coat that radiates health.
                </p>
                <div className="pt-4 border-t-2 border-warmBlack/20">
                  <p className="text-sm text-warmBlack/60">Duration: 1-2 hours</p>
                </div>
              </div>

              {/* Service 2 - Styling */}
              <div className="bg-terracotta/10 border-4 border-warmBlack p-8 hover:shadow-xl transition-all duration-300 rotate-[1deg] hover:rotate-0">
                <div className="w-20 h-20 bg-terracotta border-4 border-warmBlack flex items-center justify-center mb-6 rotate-[-12deg] group-hover:rotate-0 transition-transform">
                  <svg className="w-10 h-10 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl font-bold mb-4 text-warmBlack">Styling</h3>
                <p className="text-warmBlack/80 mb-6 leading-relaxed">
                  Expert styling tailored to your dog’s breed and preferences. From trims to stylish cuts, we bring your vision to life while prioritizing your dog’s comfort.
                </p>
                <div className="pt-4 border-t-2 border-warmBlack/20">
                  <p className="text-sm text-warmBlack/60">Duration: 1-1.5 hours</p>
                </div>
              </div>

              {/* Service 3 - Nail Clipping */}
              <div className="bg-butter/10 border-4 border-warmBlack p-8 hover:shadow-xl transition-all duration-300 rotate-[-1deg] hover:rotate-0">
                <div className="w-20 h-20 bg-sage border-4 border-warmBlack flex items-center justify-center mb-6 rotate-12 group-hover:rotate-0 transition-transform">
                  <svg className="w-10 h-10 text-cream" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="font-display text-3xl font-bold mb-4 text-warmBlack">Nail Clipping</h3>
                <p className="text-warmBlack/80 mb-6 leading-relaxed">
                  Our nail trimming services keep your dog’s paws healthy and happy. We carefully trim and shape nails to prevent discomfort and promote healthy paw pads.
                </p>
                <div className="pt-4 border-t-2 border-warmBlack/20">
                  <p className="text-sm text-warmBlack/60">Duration: 15-20 minutes</p>
                </div>
              </div>
            </div>

            {/* Additional info */}
            <div className="mt-16 text-center">
              <div className="inline-block bg-clay/20 border-2 border-warmBlack/20 px-8 py-4 rotate-[-1deg]">
                <p className="text-warmBlack/80 font-medium">
                  ✂️ All services include a complimentary health check • We use only natural, pet-safe products
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section - MOVED BEFORE PACKAGES */}
      <section
        id="section-testimonials"
        className={`py-32 bg-cream transition-all duration-1000 ${
          isVisible['section-testimonials'] ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-16">
              <div className="inline-block mb-6 px-5 py-2 bg-clay/20 rotate-[-1deg]">
                <p className="text-sm font-bold tracking-widest uppercase text-warmBlack">Testimonials</p>
              </div>
              <h2 className="font-display font-black text-5xl lg:text-6xl leading-tight text-warmBlack">
                Happy Pups,<br />Happier Owners
              </h2>
            </div>

            {/* Reviews in staggered layout */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Review 1 */}
              <div className="bg-white border-4 border-warmBlack p-8 rotate-[-1deg] hover:rotate-0 transition-transform duration-300">
                {/* Dog photo */}
                <div className="mb-4 -mx-8 -mt-8 h-64 overflow-hidden bg-sage/20">
                  <img 
                    src="https://images.unsplash.com/photo-1591160690555-5debfba289f0?q=80&w=1364&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Max the Golden Retriever" 
                    className="w-full h-full object-cover object-[center_20%] hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-butter" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-lg text-warmBlack/80 mb-6 leading-relaxed">
                  "Max has never looked better! The team really took their time and he wasn't stressed at all. Love the personal touch."
                </p>
                <div className="border-t-2 border-warmBlack/10 pt-4 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full border-3 border-warmBlack overflow-hidden flex-shrink-0 bg-sage">
                    <img 
                      src="https://i.pravatar.cc/150?img=5" 
                      alt="Sarah M." 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-display font-bold text-xl text-warmBlack">Sarah M.</p>
                    <p className="text-sm text-warmBlack/60">Golden Retriever mum</p>
                  </div>
                </div>
              </div>

              {/* Review 2 */}
              <div className="bg-white border-4 border-warmBlack p-8 rotate-[1deg] hover:rotate-0 transition-transform duration-300">
                {/* Dog photo */}
                <div className="mb-4 -mx-8 -mt-8 h-64 overflow-hidden bg-terracotta/20">
                  <img 
                    src="https://images.unsplash.com/photo-1605244863941-3a3ed921c60d?q=80&w=2340&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Poodle after grooming" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-butter" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-lg text-warmBlack/80 mb-6 leading-relaxed">
                  "My anxious poodle actually enjoys going now! They're so patient and kind. Absolutely brilliant service."
                </p>
                <div className="border-t-2 border-warmBlack/10 pt-4 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full border-3 border-warmBlack overflow-hidden flex-shrink-0 bg-terracotta">
                    <img 
                      src="https://i.pravatar.cc/150?img=12" 
                      alt="James C." 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-display font-bold text-xl text-warmBlack">James C.</p>
                    <p className="text-sm text-warmBlack/60">Poodle parent</p>
                  </div>
                </div>
              </div>

              {/* Review 3 */}
              <div className="bg-white border-4 border-warmBlack p-8 rotate-[-1deg] hover:rotate-0 transition-transform duration-300">
                {/* Dog photo */}
                <div className="mb-4 -mx-8 -mt-8 h-64 overflow-hidden bg-butter/20">
                  <img 
                    src="https://images.unsplash.com/photo-1577938006455-9c04410b9a67?q=80&w=1335&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Luna the Husky" 
                    className="w-full h-full object-cover object-[center_3%] hover:scale-105 transition-transform duration-300"
                  />
                </div>
                
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-6 h-6 text-butter" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-lg text-warmBlack/80 mb-6 leading-relaxed">
                  "Best grooming service in town! Luna's coat has never been softer. They really know their stuff."
                </p>
                <div className="border-t-2 border-warmBlack/10 pt-4 flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full border-3 border-warmBlack overflow-hidden flex-shrink-0 bg-butter">
                    <img 
                      src="https://i.pravatar.cc/150?img=47" 
                      alt="Emily R." 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-display font-bold text-xl text-warmBlack">Emily R.</p>
                    <p className="text-sm text-warmBlack/60">Husky owner</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packages/Pricing Section - NOW AFTER TESTIMONIALS */}
      <section
        id="section-packages"
        className={`py-32 bg-paw-pattern transition-all duration-1000 ${
          isVisible['section-packages'] ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-20" id="services">
              <div className="inline-block mb-6 px-5 py-2 bg-clay/20 rotate-[1deg]">
                <p className="text-sm font-bold tracking-widest uppercase text-warmBlack">Packages</p>
              </div>
              <h2 className="font-display font-black text-6xl lg:text-7xl leading-tight text-warmBlack mb-6">
                Pick Your<br />
                <span className="underline-sketch">Perfect Package</span>
              </h2>
              <p className="text-xl text-warmBlack/70 max-w-2xl mx-auto">
                From quick tidy-ups to full spa days—we've got your pup covered
              </p>
            </div>

            {/* Pricing Grid */}
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Basic Package */}
              <div className="bg-white border-4 border-warmBlack p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="mb-6">
                  <h3 className="font-display text-4xl font-bold text-warmBlack mb-2">The Quick Tidy</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-6xl font-black text-warmBlack">£38</span>
                    <span className="text-warmBlack/60 font-medium">per visit</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8 pb-8 border-b-2 border-dashed border-warmBlack/20">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-sage flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack/80 font-medium">Bath with premium shampoo</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-sage flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack/80 font-medium">Blow-dry & brush-out</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-sage flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack/80 font-medium">Nail trim & filing</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-sage flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack/80 font-medium">Ear cleaning</span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="block text-center px-6 py-4 bg-warmBlack text-cream font-bold text-lg hover:bg-terracotta transition-colors duration-300 border-2 border-warmBlack"
                >
                  Choose This
                </a>
              </div>

              {/* Premium Package - FEATURED */}
              <div className="relative bg-butter border-4 border-warmBlack p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 lg:scale-105">
                {/* Badge */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-terracotta px-6 py-2 border-4 border-warmBlack rotate-[-2deg]">
                  <span className="font-display font-black text-cream text-sm tracking-wider">MOST POPULAR</span>
                </div>

                <div className="mb-6 mt-4">
                  <h3 className="font-display text-4xl font-bold text-warmBlack mb-2">The Full Groom</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-6xl font-black text-warmBlack">£62</span>
                    <span className="text-warmBlack/60 font-medium">per visit</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8 pb-8 border-b-2 border-dashed border-warmBlack/30">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-warmBlack flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-butter" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack font-bold">Everything in Quick Tidy</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-warmBlack flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-butter" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack font-bold">Full haircut & styling</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-warmBlack flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-butter" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack font-bold">Teeth brushing</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-warmBlack flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-butter" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack font-bold">Paw pad treatment</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-warmBlack flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-butter" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack font-bold">Bandana or bow tie</span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="block text-center px-6 py-4 bg-warmBlack text-butter font-bold text-lg hover:bg-terracotta hover:text-cream transition-colors duration-300 border-2 border-warmBlack"
                >
                  Choose This
                </a>
              </div>

              {/* Deluxe Package */}
              <div className="bg-white border-4 border-warmBlack p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <div className="mb-6">
                  <h3 className="font-display text-4xl font-bold text-warmBlack mb-2">The Spa Day</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-6xl font-black text-warmBlack">£92</span>
                    <span className="text-warmBlack/60 font-medium">per visit</span>
                  </div>
                </div>

                <div className="space-y-3 mb-8 pb-8 border-b-2 border-dashed border-warmBlack/20">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-terracotta flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack/80 font-medium">Everything in Full Groom</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-terracotta flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack/80 font-medium">Deep conditioning mask</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-terracotta flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack/80 font-medium">Blueberry facial scrub</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-terracotta flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack/80 font-medium">Aromatherapy treatment</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-terracotta flex-shrink-0 flex items-center justify-center mt-0.5">
                      <svg className="w-4 h-4 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-warmBlack/80 font-medium">Premium cologne spritz</span>
                  </div>
                </div>

                <a
                  href="#contact"
                  className="block text-center px-6 py-4 bg-warmBlack text-cream font-bold text-lg hover:bg-terracotta transition-colors duration-300 border-2 border-warmBlack"
                >
                  Choose This
                </a>
              </div>
            </div>

            <p className="text-center text-warmBlack/60 mt-10 text-sm">
              * Prices vary by size and coat condition. We'll give you an exact quote when you call.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="section-contact"
        className={`py-32 bg-sage transition-all duration-1000 ${
          isVisible['section-contact'] ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-16" id="contact">
              <div className="inline-block mb-6 px-5 py-2 bg-warmBlack/10 rotate-[1deg]">
                <p className="text-sm font-bold tracking-widest uppercase text-warmBlack">Get In Touch</p>
              </div>
              <h2 className="font-display font-black text-6xl lg:text-7xl leading-tight text-warmBlack mb-6">
                Let's Get<br />Your Pup Booked
              </h2>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div className="bg-white border-4 border-warmBlack p-8">
                  <h3 className="font-display text-3xl font-bold mb-6 text-warmBlack">Visit Us</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-terracotta flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-cream" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-bold text-warmBlack mb-1">Phone</p>
                        <a href="tel:+441234567890" className="text-lg text-warmBlack/70 hover:text-terracotta transition-colors">
                          07375 592083
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-butter flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-warmBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-bold text-warmBlack mb-1">Email</p>
                        <a href="mailto:hello@tidyteds.com" className="text-lg text-warmBlack/70 hover:text-terracotta transition-colors">
                          Tidyteds@outlook.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-sage flex items-center justify-center flex-shrink-0 border-2 border-warmBlack">
                        <svg className="w-6 h-6 text-warmBlack" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-bold text-warmBlack mb-1">Location</p>
                        <p className="text-lg text-warmBlack/70">
                          14 St. Andrews<br />
                          Grantham, Lincs, NG319PE
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="bg-clay border-4 border-warmBlack p-8">
                  <h3 className="font-display text-3xl font-bold mb-6 text-warmBlack">Opening Hours</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center pb-3 border-b-2 border-dashed border-warmBlack/20">
                      <span className="font-bold text-warmBlack">Monday – Wednesday</span>
                      <span className="text-warmBlack/60 italic">Closed</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b-2 border-dashed border-warmBlack/20">
                      <span className="font-bold text-warmBlack">Thursday</span>
                      <span className="text-warmBlack/80">8am – 5pm</span>
                    </div>
                    <div className="flex justify-between items-center pb-3 border-b-2 border-dashed border-warmBlack/20">
                      <span className="font-bold text-warmBlack">Friday</span>
                      <span className="text-warmBlack/80">8am – 5pm</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-warmBlack">Saturday – Sunday</span>
                      <span className="text-warmBlack/60 italic">Closed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="bg-white border-4 border-warmBlack p-8">
                <h3 className="font-display text-3xl font-bold mb-6 text-warmBlack">Book Online</h3>
                
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block font-bold text-warmBlack mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-warmBlack focus:border-terracotta focus:outline-none transition-colors"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-bold text-warmBlack mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-warmBlack focus:border-terracotta focus:outline-none transition-colors"
                      placeholder="jane@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block font-bold text-warmBlack mb-2">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-warmBlack focus:border-terracotta focus:outline-none transition-colors"
                      placeholder="01234 567 890"
                    />
                  </div>

                  <div>
                    <label htmlFor="breed" className="block font-bold text-warmBlack mb-2">
                      Dog Breed *
                    </label>
                    <input
                      type="text"
                      id="breed"
                      name="breed"
                      value={formData.breed}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-warmBlack focus:border-terracotta focus:outline-none transition-colors"
                      placeholder="Golden Retriever"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="date" className="block font-bold text-warmBlack mb-2">
                        Date *
                      </label>
                      <input
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-warmBlack focus:border-terracotta focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="time" className="block font-bold text-warmBlack mb-2">
                        Time *
                      </label>
                      <input
                        type="time"
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-warmBlack focus:border-terracotta focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="notes" className="block font-bold text-warmBlack mb-2">
                      Special Requests
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      value={formData.notes}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border-2 border-warmBlack focus:border-terracotta focus:outline-none transition-colors resize-none"
                      placeholder="Any special needs or requests for your pup?"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 bg-warmBlack text-cream font-bold text-lg hover:bg-terracotta transition-colors duration-300 border-2 border-warmBlack"
                  >
                    Request Appointment
                  </button>

                  <p className="text-sm text-warmBlack/60 text-center">
                    We'll confirm your appointment within 24 hours
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-warmBlack text-cream py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-12 mb-12">
              {/* Brand */}
              <div>
                <h3 className="font-display text-4xl font-black mb-2 text-butter">Tidy Ted's</h3>
                <p className="text-cream/70 mb-6">Making tails wag since 2023</p>
                <div className="flex gap-4">
                  <a href="#" className="w-12 h-12 bg-butter hover:bg-terracotta transition-colors flex items-center justify-center" aria-label="Facebook">
                    <svg className="w-6 h-6 text-warmBlack" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a href="#" className="w-12 h-12 bg-butter hover:bg-terracotta transition-colors flex items-center justify-center" aria-label="Instagram">
                    <svg className="w-6 h-6 text-warmBlack" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a href="#" className="w-12 h-12 bg-butter hover:bg-terracotta transition-colors flex items-center justify-center" aria-label="Twitter">
                    <svg className="w-6 h-6 text-warmBlack" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                    </svg>
                  </a>
                </div>
              </div>

              {/* Quick Links */}
              <div>
                <h4 className="font-display font-bold text-xl mb-4 text-butter">Quick Links</h4>
                <ul className="space-y-2">
                  <li><a href="#section-about" className="text-cream/70 hover:text-butter transition-colors">About Us</a></li>
                  <li><a href="#section-services" className="text-cream/70 hover:text-butter transition-colors">Services</a></li>
                  <li><a href="#section-testimonials" className="text-cream/70 hover:text-butter transition-colors">Reviews</a></li>
                  <li><a href="#services" className="text-cream/70 hover:text-butter transition-colors">Pricing</a></li>
                  <li><a href="#contact" className="text-cream/70 hover:text-butter transition-colors">Contact</a></li>
                </ul>
              </div>

              {/* Newsletter */}
              <div>
                <h4 className="font-display font-bold text-xl mb-4 text-butter">Stay in Touch</h4>
                <p className="text-cream/70 mb-4">Get grooming tips & special offers</p>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="flex-1 px-4 py-2 bg-cream/10 border-2 border-cream/20 text-cream placeholder-cream/40 focus:border-butter focus:outline-none"
                  />
                  <button className="px-4 py-2 bg-butter text-warmBlack font-bold hover:bg-terracotta transition-colors">
                    →
                  </button>
                </div>
              </div>
            </div>

            <div className="border-t-2 border-cream/20 pt-8 text-center">
              <p className="text-cream/60 text-sm">
                © 2025 Tidy Ted's Dog Grooming. All rights reserved. • Made with love & dog treats.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
