import React from 'react';

const About = () => {
  const teamMembers = [
    {
      name: "lett lett",
      role: "Founder & CEO",
      image: "👩‍💼",
      description: "Passionate about organic farming and sustainable agriculture with over --- years of experience."
    },
    {
      name: "Michael Chenacho",
      role: "Head of Operations",
      image: "👨‍🌾",
      description: "Ensures our supply chain maintains the highest quality standards from farm to table."
    },
    {
      name: "Emily Emm",
      role: "Product Manager",
      image: "👩‍🔬",
      description: "Curates the best organic products and maintains relationships with local farmers."
    },
    {
      name: "David David",
      role: "Customer Experience",
      image: "👨‍💻",
      description: "Dedicated to providing exceptional service and building lasting customer relationships."
    }
  ];

  const stats = [
    { number: "10K+", label: "Happy Customers" },
    { number: "50+", label: "Local Farms" },
    { number: "100%", label: "Organic Products" },
    { number: "24/7", label: "Customer Support" }
  ];

  const values = [
    {
      icon: "🌱",
      title: "Sustainability",
      description: "We prioritize eco-friendly practices and support local farming communities."
    },
    {
      icon: "❤️",
      title: "Quality",
      description: "Every product is carefully selected and meets our strict quality standards."
    },
    {
      icon: "🤝",
      title: "Community",
      description: "We build strong relationships with farmers and customers alike."
    },
    {
      icon: "🚀",
      title: "Innovation",
      description: "Constantly improving our processes to deliver better service and products."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-lime-500 to-green-500 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">About Vegefoods</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8 opacity-90">
            Bringing fresh, organic produce from local farms directly to your table since 20--
          </p>
          <div className="flex justify-center space-x-4">
            <button className="bg-white text-lime-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-200">
              Our Story
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-lime-600 transition duration-200">
              Meet the Team
            </button>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2015, Vegefoods began as a small farmers' market stall with a simple mission: 
                to make fresh, organic produce accessible to everyone. What started as a passion project 
                has grown into a trusted online marketplace connecting local farmers with health-conscious consumers.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We believe that everyone deserves access to high-quality, nutritious food that's good for 
                both people and the planet. Our commitment to sustainability extends from our farming 
                practices to our packaging and delivery methods.
              </p>
              <div className="flex items-center space-x-4">
                <div className="bg-lime-100 text-lime-600 px-4 py-2 rounded-full font-semibold">
                  🌍 Eco-Friendly
                </div>
                <div className="bg-lime-100 text-lime-600 px-4 py-2 rounded-full font-semibold">
                  🏆 Award Winning
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-lime-50 p-6 rounded-lg text-center">
                  <div className="text-3xl mb-2">🎯</div>
                  <h3 className="font-semibold text-gray-800">Our Mission</h3>
                  <p className="text-gray-600 text-sm mt-2">
                    To make organic, fresh produce accessible to everyone while supporting local farmers.
                  </p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg text-center">
                  <div className="text-3xl mb-2">👁️</div>
                  <h3 className="font-semibold text-gray-800">Our Vision</h3>
                  <p className="text-gray-600 text-sm mt-2">
                    A world where everyone has access to sustainable, healthy food choices.
                  </p>
                </div>
                <div className="bg-emerald-50 p-6 rounded-lg text-center">
                  <div className="text-3xl mb-2">⭐</div>
                  <h3 className="font-semibold text-gray-800">Quality Promise</h3>
                  <p className="text-gray-600 text-sm mt-2">
                    Every product is hand-selected and meets our strict quality standards.
                  </p>
                </div>
                <div className="bg-teal-50 p-6 rounded-lg text-center">
                  <div className="text-3xl mb-2">💚</div>
                  <h3 className="font-semibold text-gray-800">Community First</h3>
                  <p className="text-gray-600 text-sm mt-2">
                    Building strong relationships with farmers and customers alike.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-lime-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-lime-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Values</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              These core principles guide everything we do at Vegefoods
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm text-center hover:shadow-md transition duration-200">
                <div className="text-4xl mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The passionate people behind Vegefoods who work tirelessly to bring you the best
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition duration-200">
                <div className="bg-lime-100 p-8 text-center">
                  <div className="text-6xl mb-4">{member.image}</div>
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-semibold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-lime-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-lime-500 to-green-500 py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Experience Freshness?
          </h2>
          <p className="text-xl text-white opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust us for their daily organic needs
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-white text-lime-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-200">
              Shop Now
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-lime-600 transition duration-200">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;