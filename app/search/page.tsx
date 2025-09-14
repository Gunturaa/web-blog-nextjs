"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Mock data untuk search (posts + albums)
const searchData = [
  {
    id: 1,
    title: "Getting Started with Next.js",
    type: "post",
    category: "Technology",
    excerpt: "Learn the basics of Next.js and how to build modern web applications with React.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=200&fit=crop",
    date: "2024-01-15"
  },
  {
    id: 2,
    title: "The Future of Web Development",
    type: "post",
    category: "Technology",
    excerpt: "Exploring emerging trends and technologies that will shape the future of web development.",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=300&h=200&fit=crop",
    date: "2024-01-10"
  },
  {
    id: 3,
    title: "Design Principles for Developers",
    type: "post",
    category: "Design",
    excerpt: "Essential design principles that every developer should know to create better user experiences.",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=300&h=200&fit=crop",
    date: "2024-01-05"
  },
  {
    id: 4,
    title: "Building Responsive Websites",
    type: "post",
    category: "Web Development",
    excerpt: "Best practices for creating websites that work perfectly on all devices and screen sizes.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&h=200&fit=crop",
    date: "2024-01-01"
  },
  {
    id: 5,
    title: "Nature Photography",
    type: "album",
    category: "Nature",
    excerpt: "Capturing the beauty of nature through my lens",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
    date: "2024-01-20",
    photoCount: 24
  },
  {
    id: 6,
    title: "Urban Landscapes",
    type: "album",
    category: "Architecture",
    excerpt: "Cityscapes and architectural marvels from around the world",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=300&h=200&fit=crop",
    date: "2024-01-15",
    photoCount: 18
  },
  {
    id: 7,
    title: "Street Photography",
    type: "album",
    category: "Street",
    excerpt: "Moments and stories captured on the streets",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop",
    date: "2024-01-10",
    photoCount: 32
  },
  {
    id: 8,
    title: "Portrait Sessions",
    type: "album",
    category: "Portrait",
    excerpt: "Professional portrait photography sessions",
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=200&fit=crop",
    date: "2024-01-05",
    photoCount: 15
  }
];

const Search = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState<"all" | "post" | "album">("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Filter data based on search criteria
  const filteredData = searchData.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = selectedType === "all" || item.type === selectedType;
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  // Get unique categories
  const categories = Array.from(new Set(searchData.map(item => item.category)));

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage="posts" />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Search</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find posts, albums, and content across my portfolio.
          </p>
        </div>

        {/* Search Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search Input */}
            <div>
              <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <input
                type="text"
                id="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search posts and albums..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            {/* Type Filter */}
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Type
              </label>
              <select
                id="type"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as "all" | "post" | "album")}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="all">All</option>
                <option value="post">Posts</option>
                <option value="album">Albums</option>
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                id="category"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Search Results
          </h2>
          <p className="text-gray-600">
            Found {filteredData.length} result{filteredData.length !== 1 ? 's' : ''}
            {searchTerm && ` for "${searchTerm}"`}
          </p>
        </div>

        {/* Results Grid */}
        {filteredData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredData.map((item) => (
              <Link 
                key={`${item.type}-${item.id}`} 
                href={item.type === 'post' ? `/posts/${item.id}` : `/albums`}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group"
              >
                <div className="relative">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      item.type === 'post' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-green-100 text-green-800'
                    }`}>
                      {item.type === 'post' ? '📝 Post' : '🖼️ Album'}
                    </span>
                  </div>
                  {item.type === 'album' && item.photoCount && (
                    <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-2 py-1 rounded-full">
                      <span className="text-sm font-medium text-gray-700">{item.photoCount} photos</span>
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-indigo-600 font-medium">{item.category}</span>
                    <span className="text-sm text-gray-500">{item.date}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {item.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm line-clamp-3">
                    {item.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl text-gray-400">🔍</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search terms or filters to find what you're looking for.
            </p>
            <button 
              onClick={() => {
                setSearchTerm("");
                setSelectedType("all");
                setSelectedCategory("all");
              }}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Search;
