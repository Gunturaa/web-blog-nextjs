import Link from "next/link";
import Image from "next/image";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Mock data untuk posts (sama dengan di posts/page.tsx)
const posts = [
  {
    id: 1,
    title: "Getting Started with Next.js",
    excerpt: "Learn the basics of Next.js and how to build modern web applications with React.",
    content: `
      <p>Next.js is a powerful React framework that makes it easy to build production-ready web applications. In this comprehensive guide, we'll explore the fundamentals of Next.js and how it can accelerate your development process.</p>
      
      <h2>What is Next.js?</h2>
      <p>Next.js is a React framework that provides additional features like server-side rendering, static site generation, and API routes. It's built on top of React and provides a great developer experience with features like:</p>
      
      <ul>
        <li>Server-side rendering (SSR)</li>
        <li>Static site generation (SSG)</li>
        <li>API routes</li>
        <li>Automatic code splitting</li>
        <li>Built-in CSS support</li>
        <li>Image optimization</li>
      </ul>
      
      <h2>Getting Started</h2>
      <p>To create a new Next.js project, you can use the following command:</p>
      
      <pre><code>npx create-next-app@latest my-app</code></pre>
      
      <p>This will create a new Next.js application with all the necessary dependencies and configuration files.</p>
      
      <h2>Key Features</h2>
      <p>Next.js comes with many built-in features that make development easier:</p>
      
      <h3>File-based Routing</h3>
      <p>Next.js uses a file-based routing system. Simply create files in the pages directory, and they automatically become routes.</p>
      
      <h3>API Routes</h3>
      <p>You can create API endpoints by adding files to the pages/api directory. These files export a default function that handles HTTP requests.</p>
      
      <h2>Conclusion</h2>
      <p>Next.js is an excellent choice for building modern web applications. Its powerful features and great developer experience make it a popular choice among React developers.</p>
    `,
    date: "2024-01-15",
    category: "Technology",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=400&fit=crop",
    author: "John Doe",
    tags: ["Next.js", "React", "Web Development", "Tutorial"]
  },
  {
    id: 2,
    title: "The Future of Web Development",
    excerpt: "Exploring emerging trends and technologies that will shape the future of web development.",
    content: `
      <p>The web development landscape is constantly evolving, with new technologies and frameworks emerging regularly. In this article, we'll explore some of the most exciting trends that are shaping the future of web development.</p>
      
      <h2>Emerging Technologies</h2>
      <p>Several technologies are gaining momentum and will likely play a significant role in the future of web development:</p>
      
      <h3>WebAssembly (WASM)</h3>
      <p>WebAssembly allows you to run code written in languages like C, C++, and Rust in the browser at near-native speed. This opens up new possibilities for performance-critical applications.</p>
      
      <h3>Progressive Web Apps (PWAs)</h3>
      <p>PWAs combine the best of web and mobile apps, offering offline functionality, push notifications, and app-like experiences.</p>
      
      <h3>Edge Computing</h3>
      <p>Edge computing brings computation closer to users, reducing latency and improving performance for web applications.</p>
      
      <h2>Framework Evolution</h2>
      <p>Popular frameworks are also evolving to meet new challenges:</p>
      
      <ul>
        <li>React Server Components</li>
        <li>Vue 3 Composition API</li>
        <li>Angular's Ivy Renderer</li>
        <li>Svelte's compile-time optimizations</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>The future of web development is exciting, with new technologies and approaches that will make web applications faster, more capable, and more user-friendly.</p>
    `,
    date: "2024-01-10",
    category: "Technology",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop",
    author: "Jane Smith",
    tags: ["Web Development", "Future", "Technology", "Trends"]
  },
  {
    id: 3,
    title: "Design Principles for Developers",
    excerpt: "Essential design principles that every developer should know to create better user experiences.",
    content: `
      <p>As developers, we often focus on functionality and performance, but understanding design principles is crucial for creating applications that users love. In this article, we'll explore key design principles that every developer should know.</p>
      
      <h2>Core Design Principles</h2>
      
      <h3>1. Hierarchy</h3>
      <p>Visual hierarchy helps users understand the importance and relationship between different elements. Use size, color, and positioning to create clear hierarchies.</p>
      
      <h3>2. Consistency</h3>
      <p>Consistent design patterns make your application predictable and easier to use. Maintain consistency in colors, fonts, spacing, and interaction patterns.</p>
      
      <h3>3. Simplicity</h3>
      <p>Keep interfaces simple and focused. Remove unnecessary elements and prioritize the most important actions and information.</p>
      
      <h3>4. Accessibility</h3>
      <p>Design for all users, including those with disabilities. Use proper contrast ratios, semantic HTML, and keyboard navigation.</p>
      
      <h2>Color Theory</h2>
      <p>Understanding color theory helps create harmonious and effective color schemes:</p>
      
      <ul>
        <li>Use complementary colors for contrast</li>
        <li>Limit your color palette to 2-3 main colors</li>
        <li>Consider color psychology and cultural associations</li>
        <li>Ensure sufficient contrast for readability</li>
      </ul>
      
      <h2>Typography</h2>
      <p>Good typography improves readability and user experience:</p>
      
      <ul>
        <li>Choose readable fonts</li>
        <li>Use appropriate font sizes and line heights</li>
        <li>Limit the number of font families</li>
        <li>Create clear typographic hierarchy</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>By understanding and applying these design principles, developers can create more user-friendly and visually appealing applications.</p>
    `,
    date: "2024-01-05",
    category: "Design",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=800&h=400&fit=crop",
    author: "Mike Johnson",
    tags: ["Design", "UX", "UI", "Principles"]
  },
  {
    id: 4,
    title: "Building Responsive Websites",
    excerpt: "Best practices for creating websites that work perfectly on all devices and screen sizes.",
    content: `
      <p>Responsive web design is essential in today's multi-device world. In this comprehensive guide, we'll explore best practices for creating websites that work perfectly on all devices and screen sizes.</p>
      
      <h2>What is Responsive Design?</h2>
      <p>Responsive web design is an approach that makes web pages render well on a variety of devices and window or screen sizes. It uses flexible layouts, images, and CSS media queries.</p>
      
      <h2>Mobile-First Approach</h2>
      <p>Start designing for mobile devices first, then progressively enhance for larger screens:</p>
      
      <ul>
        <li>Design for the smallest screen first</li>
        <li>Use progressive enhancement</li>
        <li>Test on real devices</li>
        <li>Consider touch interactions</li>
      </ul>
      
      <h2>Flexible Grid Systems</h2>
      <p>Use CSS Grid and Flexbox to create flexible layouts:</p>
      
      <pre><code>.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}</code></pre>
      
      <h2>Responsive Images</h2>
      <p>Optimize images for different screen sizes:</p>
      
      <ul>
        <li>Use srcset for different image sizes</li>
        <li>Implement lazy loading</li>
        <li>Choose appropriate image formats</li>
        <li>Consider art direction for different screens</li>
      </ul>
      
      <h2>Breakpoints</h2>
      <p>Define breakpoints based on content, not device sizes:</p>
      
      <pre><code>@media (min-width: 768px) {
  /* Tablet styles */
}

@media (min-width: 1024px) {
  /* Desktop styles */
}</code></pre>
      
      <h2>Testing</h2>
      <p>Test your responsive design thoroughly:</p>
      
      <ul>
        <li>Use browser dev tools</li>
        <li>Test on real devices</li>
        <li>Check different orientations</li>
        <li>Validate accessibility</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Responsive design is crucial for modern web development. By following these best practices, you can create websites that provide excellent user experiences across all devices.</p>
    `,
    date: "2024-01-01",
    category: "Web Development",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop",
    author: "Sarah Wilson",
    tags: ["Responsive", "CSS", "Mobile", "Design"]
  }
];

interface PostDetailProps {
  params: {
    id: string;
  };
}

const PostDetail = ({ params }: PostDetailProps) => {
  const post = posts.find(p => p.id === parseInt(params.id));
  
  if (!post) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header currentPage="posts" />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
            <p className="text-xl text-gray-600 mb-8">The post you're looking for doesn't exist.</p>
            <Link href="/posts" className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition-colors font-medium">
              Back to Posts
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage="posts" />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link href="/posts" className="text-indigo-600 hover:text-indigo-700 font-medium">
            ← Back to Posts
          </Link>
        </nav>

        {/* Article Header */}
        <article className="bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="aspect-w-16 aspect-h-9">
            <Image 
              src={post.image} 
              alt={post.title}
              width={800}
              height={400}
              className="w-full h-64 md:h-96 object-cover"
              priority
            />
          </div>
          
          <div className="p-8">
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
              <span className="text-gray-500 text-sm">{post.date}</span>
              <span className="text-gray-500 text-sm">{post.readTime}</span>
              <span className="text-gray-500 text-sm">By {post.author}</span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              {post.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {post.excerpt}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag) => (
                <span key={tag} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Content */}
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>
        </article>

        {/* Related Posts */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts
              .filter(p => p.id !== post.id)
              .slice(0, 2)
              .map((relatedPost) => (
                <Link key={relatedPost.id} href={`/posts/${relatedPost.id}`}>
                  <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                    <Image 
                      src={relatedPost.image} 
                      alt={relatedPost.title}
                      width={400}
                      height={200}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {relatedPost.excerpt}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PostDetail;
