import Header from "../components/Header";
import Footer from "../components/Footer";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage="about" />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Me
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Passionate developer, creative photographer, and lifelong learner sharing insights 
            about technology, design, and the art of storytelling.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Profile Image */}
          <div className="flex justify-center lg:justify-start">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop" 
                alt="Profile"
                className="w-80 h-96 object-cover rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>

          {/* About Text */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">My Story</h2>
              <p className="text-gray-600 leading-relaxed">
                Hi! I'm a passionate full-stack developer with over 5 years of experience 
                building web applications. I love creating digital experiences that are 
                both beautiful and functional.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">What I Do</h3>
              <p className="text-gray-600 leading-relaxed">
                I specialize in modern web technologies including React, Next.js, Node.js, 
                and TypeScript. I'm also passionate about photography and enjoy capturing 
                moments that tell stories.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">My Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To bridge the gap between technology and creativity, building applications 
                that not only work well but also inspire and delight users.
              </p>
            </div>
          </div>
        </div>

        {/* Skills Section */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Skills & Expertise</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Frontend */}
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 text-2xl">💻</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Frontend Development</h3>
              <ul className="text-gray-600 space-y-1">
                <li>React & Next.js</li>
                <li>TypeScript</li>
                <li>Tailwind CSS</li>
                <li>Responsive Design</li>
              </ul>
            </div>

            {/* Backend */}
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 text-2xl">⚙️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Backend Development</h3>
              <ul className="text-gray-600 space-y-1">
                <li>Node.js & Express</li>
                <li>PostgreSQL & MongoDB</li>
                <li>RESTful APIs</li>
                <li>Authentication</li>
              </ul>
            </div>

            {/* Design */}
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-indigo-600 text-2xl">🎨</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Design & Photography</h3>
              <ul className="text-gray-600 space-y-1">
                <li>UI/UX Design</li>
                <li>Adobe Creative Suite</li>
                <li>Photography</li>
                <li>Visual Storytelling</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">Experience</h2>
          
          <div className="space-y-8">
            <div className="flex items-start space-x-4">
              <div className="w-4 h-4 bg-indigo-600 rounded-full mt-2"></div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Senior Frontend Developer</h3>
                <p className="text-indigo-600 font-medium">TechCorp Inc. • 2022 - Present</p>
                <p className="text-gray-600 mt-2">
                  Leading frontend development for enterprise applications, mentoring junior developers, 
                  and implementing modern React patterns and best practices.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-4 h-4 bg-indigo-600 rounded-full mt-2"></div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Full Stack Developer</h3>
                <p className="text-indigo-600 font-medium">StartupXYZ • 2020 - 2022</p>
                <p className="text-gray-600 mt-2">
                  Built end-to-end web applications from scratch, working closely with design teams 
                  to create seamless user experiences.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="w-4 h-4 bg-indigo-600 rounded-full mt-2"></div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">Frontend Developer</h3>
                <p className="text-indigo-600 font-medium">Digital Agency • 2019 - 2020</p>
                <p className="text-gray-600 mt-2">
                  Developed responsive websites and web applications for various clients, 
                  focusing on performance and accessibility.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Fun Facts */}
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg shadow-sm p-8 text-white">
          <h2 className="text-3xl font-bold text-center mb-8">Fun Facts About Me</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center space-x-4">
              <span className="text-2xl">☕</span>
              <div>
                <h3 className="font-semibold">Coffee Enthusiast</h3>
                <p className="text-indigo-100">I can't start my day without a perfect cup of coffee</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-2xl">📚</span>
              <div>
                <h3 className="font-semibold">Book Lover</h3>
                <p className="text-indigo-100">Always reading something new, from tech books to fiction</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-2xl">🌱</span>
              <div>
                <h3 className="font-semibold">Plant Parent</h3>
                <p className="text-indigo-100">Growing a small jungle in my apartment</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-2xl">🎵</span>
              <div>
                <h3 className="font-semibold">Music Producer</h3>
                <p className="text-indigo-100">Creating electronic music in my spare time</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
