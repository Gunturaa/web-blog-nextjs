import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Mock data untuk albums
const albums = [
  {
    id: 1,
    title: "Nature Photography",
    description: "Capturing the beauty of nature through my lens",
    photoCount: 24,
    coverImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    category: "Nature",
    date: "2024-01-20"
  },
  {
    id: 2,
    title: "Urban Landscapes",
    description: "Cityscapes and architectural marvels from around the world",
    photoCount: 18,
    coverImage: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
    category: "Architecture",
    date: "2024-01-15"
  },
  {
    id: 3,
    title: "Street Photography",
    description: "Moments and stories captured on the streets",
    photoCount: 32,
    coverImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    category: "Street",
    date: "2024-01-10"
  },
  {
    id: 4,
    title: "Portrait Sessions",
    description: "Professional portrait photography sessions",
    photoCount: 15,
    coverImage: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop",
    category: "Portrait",
    date: "2024-01-05"
  },
  {
    id: 5,
    title: "Travel Adventures",
    description: "Photos from my travels around the globe",
    photoCount: 45,
    coverImage: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=300&fit=crop",
    category: "Travel",
    date: "2024-01-01"
  },
  {
    id: 6,
    title: "Macro Photography",
    description: "Exploring the tiny details of our world",
    photoCount: 20,
    coverImage: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop",
    category: "Macro",
    date: "2023-12-28"
  }
];

const Albums = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage="albums" />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Photo Albums</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A collection of my photography work organized by themes and projects.
          </p>
        </div>

        {/* Albums Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {albums.map((album) => (
            <div key={album.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
              <div className="relative">
                <img 
                  src={album.coverImage} 
                  alt={album.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                      View Album
                    </button>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-2 py-1 rounded-full">
                  <span className="text-sm font-medium text-gray-700">{album.photoCount} photos</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-indigo-600 font-medium">{album.category}</span>
                  <span className="text-sm text-gray-500">{album.date}</span>
                </div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {album.title}
                </h2>
                <p className="text-gray-600 text-sm">
                  {album.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-900 text-center mb-8">Photography Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-2">154</div>
              <div className="text-gray-600">Total Photos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-2">6</div>
              <div className="text-gray-600">Albums</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-2">12</div>
              <div className="text-gray-600">Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-2">2</div>
              <div className="text-gray-600">Years</div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Albums;