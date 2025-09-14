import Image from "next/image";
import Link from "next/link";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header currentPage="home" />

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Welcome to My Blog & Portfolio
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Explore my thoughts, projects, and creative work. A place where ideas come to life.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/posts" 
              className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
            >
              Read My Posts
            </Link>
            <Link 
              href="/albums" 
              className="bg-white text-indigo-600 px-8 py-3 rounded-lg border-2 border-indigo-600 hover:bg-indigo-50 transition-colors font-medium"
            >
              View Albums
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-indigo-600 text-xl">📝</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Blog Posts</h3>
            <p className="text-gray-600">Read my latest thoughts on technology, design, and life.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-indigo-600 text-xl">🖼️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Photo Albums</h3>
            <p className="text-gray-600">Browse through my photography and visual projects.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
              <span className="text-indigo-600 text-xl">💼</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Portfolio</h3>
            <p className="text-gray-600">Discover my projects and professional work.</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
