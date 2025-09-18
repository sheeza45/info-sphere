"use client";

export default function Home() {
  return (
    <div className="bg-gray-50 text-gray-900">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">
          <h1 className="text-2xl font-bold text-indigo-600">InfoSphere</h1>
          <ul className="flex space-x-6 font-medium">
            <li><a href="#home" className="hover:text-indigo-600">Home</a></li>
            <li><a href="#about" className="hover:text-indigo-600">About</a></li>
            <li><a href="#mission" className="hover:text-indigo-600">Mission</a></li>
            <li><a href="#services" className="hover:text-indigo-600">Services</a></li>
            <li><a href="#team" className="hover:text-indigo-600">Team</a></li>
            <li><a href="#impact" className="hover:text-indigo-600">Impact</a></li>
            <li><a href="#contact" className="hover:text-indigo-600">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section with Image */}
      <section id="home" className="text-center py-20 px-6 bg-indigo-600 text-white">
        <img
          src="/infosphere.jpg"
          alt="Innovation Hub"
          className="mx-auto rounded-lg shadow-lg mb-8 w-3/4"
        />
        <h2 className="text-5xl font-bold mb-4">Welcome to InfoSphere</h2>
        <p className="max-w-3xl mx-auto text-lg">
          InfoSphere is a global hub for innovation, knowledge, and technology. We
          connect people with ideas, foster research, and deliver solutions that
          change the world.
        </p>
        <button className="mt-8 px-8 py-3 bg-white text-indigo-600 rounded-lg font-semibold hover:bg-gray-100">
          Discover More
        </button>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">About Us</h3>
        <p className="max-w-5xl mx-auto text-gray-700 text-lg leading-relaxed">
          Founded in 2025, InfoSphere is dedicated to making information and
          innovation accessible to all. We are a team of thinkers, creators,
          scientists, and entrepreneurs working across industries like technology,
          education, healthcare, and sustainability. <br /><br />
          Our goal is to bridge the gap between knowledge and action, empowering
          communities and organizations with tools, insights, and research that
          create a better tomorrow.
        </p>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-20 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">Our Mission</h3>
        <p className="max-w-4xl mx-auto text-gray-700 text-lg leading-relaxed">
          To democratize access to knowledge and innovation. At InfoSphere, we
          believe every idea matters. By providing resources, mentorship, and
          collaboration, we transform ideas into impactful solutions. Our mission
          is to empower youth, entrepreneurs, and organizations to tackle global
          challenges.
        </p>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-gray-100">
        <h3 className="text-3xl font-bold text-center mb-12">What We Offer</h3>
        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto text-center">
          <div className="bg-white p-8 shadow-lg rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Research Programs</h4>
            <p>Collaborating with universities and institutes for cutting-edge research.</p>
          </div>
          <div className="bg-white p-8 shadow-lg rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Innovation Labs</h4>
            <p>Providing tools, mentorship, and funding to bring ideas to life.</p>
          </div>
          <div className="bg-white p-8 shadow-lg rounded-lg">
            <h4 className="text-xl font-semibold mb-3">Global Networking</h4>
            <p>Connecting innovators, thinkers, and leaders worldwide.</p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-20 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">Meet Our Team</h3>
        <p className="max-w-3xl mx-auto text-gray-700 mb-10">
          The driving force behind InfoSphere — diverse, passionate, and global.
        </p>
        <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">Sheeza Fatima</h4>
            <p className="text-gray-600">Founder & Visionary</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">Michael Lee</h4>
            <p className="text-gray-600">Head of Research</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-xl font-semibold mb-2">Ayesha Khan</h4>
            <p className="text-gray-600">Innovation Lead</p>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 px-6 bg-gray-100 text-center">
        <h3 className="text-3xl font-bold mb-6">Our Global Impact</h3>
        <p className="max-w-4xl mx-auto text-gray-700 mb-12">
          InfoSphere’s initiatives have reached thousands of students, entrepreneurs,
          and communities across 30+ countries. From climate change awareness to
          digital literacy, our projects continue to shape a sustainable and
          inclusive future.
        </p>
        <div className="grid md:grid-cols-4 gap-10 max-w-7xl mx-auto">
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-2xl font-bold text-indigo-600">30+</h4>
            <p>Countries Reached</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-2xl font-bold text-indigo-600">500+</h4>
            <p>Projects Delivered</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-2xl font-bold text-indigo-600">10k+</h4>
            <p>Students Trained</p>
          </div>
          <div className="bg-white p-6 shadow rounded-lg">
            <h4 className="text-2xl font-bold text-indigo-600">100+</h4>
            <p>Partners Worldwide</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-indigo-600 text-white text-center">
        <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
        <form className="max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded mb-4 text-black"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded mb-4 text-black"
          ></textarea>
          <button className="w-full bg-white text-indigo-600 py-3 font-semibold rounded hover:bg-gray-100">
            Send Message
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-6 text-center">
        <p>© 2025 InfoSphere. All rights reserved.</p>
      </footer>
    </div>
  );
}
