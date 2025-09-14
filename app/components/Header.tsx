import Link from "next/link";

interface HeaderProps {
  currentPage?: 'home' | 'posts' | 'albums' | 'about' | 'contact';
}

const Header = ({ currentPage = 'home' }: HeaderProps) => {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <Link href="/" className="text-2xl font-bold text-gray-900 hover:text-indigo-600 transition-colors">
            My Portfolio
          </Link>
          <nav className="space-x-8">
            <Link 
              href="/posts" 
              className={`transition-colors ${
                currentPage === 'posts' 
                  ? 'text-indigo-600 font-medium' 
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              Posts
            </Link>
            <Link 
              href="/albums" 
              className={`transition-colors ${
                currentPage === 'albums' 
                  ? 'text-indigo-600 font-medium' 
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              Albums
            </Link>
            <Link 
              href="/about" 
              className={`transition-colors ${
                currentPage === 'about' 
                  ? 'text-indigo-600 font-medium' 
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              About
            </Link>
            <Link 
              href="/contact" 
              className={`transition-colors ${
                currentPage === 'contact' 
                  ? 'text-indigo-600 font-medium' 
                  : 'text-gray-600 hover:text-indigo-600'
              }`}
            >
              Contact
            </Link>
            <Link 
              href="/search" 
              className="text-gray-600 hover:text-indigo-600 transition-colors"
            >
              🔍 Search
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
