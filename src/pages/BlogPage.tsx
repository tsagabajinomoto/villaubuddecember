import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Clock, User, Calendar, ArrowRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Mock blog posts data
const blogPosts = [
    {
        id: '1',
        slug: 'top-10-things-to-do-ubud',
        title: 'Top 10 Things to Do in Ubud: A Complete Guide',
        excerpt: 'Discover the best attractions and activities Ubud has to offer, from ancient temples to stunning rice terraces.',
        featuredImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=500&fit=crop',
        author: 'Admin',
        authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        category: 'Ubud Guide',
        publishedDate: '2024-12-01',
        readTime: 8,
    },
    {
        id: '2',
        slug: 'balinese-culture-traditions',
        title: 'Balinese Culture: Traditions You Should Know',
        excerpt: 'Learn about the rich cultural heritage of Bali and how to respectfully experience local traditions.',
        featuredImage: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&h=500&fit=crop',
        author: 'Admin',
        authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        category: 'Culture',
        publishedDate: '2024-11-15',
        readTime: 6,
    },
    {
        id: '3',
        slug: 'best-restaurants-ubud',
        title: 'Best Restaurants in Ubud for Every Budget',
        excerpt: 'From local warungs to fine dining, here are our top picks for places to eat in Ubud.',
        featuredImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=500&fit=crop',
        author: 'Admin',
        authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        category: 'Travel Tips',
        publishedDate: '2024-11-10',
        readTime: 5,
    },
    {
        id: '4',
        slug: 'villa-features-pool',
        title: 'Why a Private Pool Makes All the Difference',
        excerpt: 'Discover the luxury of having your own private pool during your Ubud villa stay.',
        featuredImage: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&h=500&fit=crop',
        author: 'Admin',
        authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        category: 'Villa Features',
        publishedDate: '2024-11-05',
        readTime: 4,
    },
    {
        id: '5',
        slug: 'hidden-waterfalls-bali',
        title: 'Hidden Waterfalls Near Ubud You Must Visit',
        excerpt: 'Escape the crowds and discover these secret waterfalls just a short drive from Ubud.',
        featuredImage: 'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=800&h=500&fit=crop',
        author: 'Admin',
        authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        category: 'Ubud Guide',
        publishedDate: '2024-10-28',
        readTime: 7,
    },
    {
        id: '6',
        slug: 'guest-story-honeymoon',
        title: 'Our Perfect Honeymoon at StayinUBUD',
        excerpt: 'Read about how one couple celebrated their love in the heart of Bali.',
        featuredImage: 'https://images.unsplash.com/photo-1529634806980-e9d52f41f28f?w=800&h=500&fit=crop',
        author: 'Guest Author',
        authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
        category: 'Guest Stories',
        publishedDate: '2024-10-20',
        readTime: 5,
    },
];

const categories = ['All', 'Travel Tips', 'Villa Features', 'Ubud Guide', 'Culture', 'Guest Stories'];

const BlogPage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');
    const [visiblePosts, setVisiblePosts] = useState(6);

    const filteredPosts = blogPosts.filter((post) => {
        const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    const featuredPost = blogPosts[0];

    const loadMore = () => {
        setVisiblePosts((prev) => prev + 6);
    };

    return (
        <div className="min-h-screen bg-[#F1F3E0]">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-24 pb-8 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-5xl font-serif font-bold text-[#2d3a29] mb-4">
                        Ubud Travel Guide & Villa Tips
                    </h1>
                    <p className="text-xl text-[#6b7c67] max-w-2xl mx-auto mb-8">
                        Discover the best of Bali through our curated articles and insider tips
                    </p>
                    {/* Search Bar */}
                    <div className="relative max-w-xl mx-auto">
                        <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6b7c67]" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search articles..."
                            className="w-full pl-12 pr-4 py-4 rounded-full border border-[#d4dbc8] bg-white focus:outline-none focus:border-[#A1BC98] shadow-sm"
                        />
                    </div>
                </div>
            </section>

            {/* Featured Post */}
            <section className="pb-12 px-4">
                <div className="max-w-6xl mx-auto">
                    <Link
                        to={`/blog/${featuredPost.slug}`}
                        className="block relative rounded-2xl overflow-hidden shadow-xl group"
                    >
                        <img
                            src={featuredPost.featuredImage}
                            alt={featuredPost.title}
                            className="w-full h-96 object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-8">
                            <span className="inline-block px-3 py-1 bg-[#A1BC98] text-sm font-medium text-[#2d3a29] rounded-full mb-4">
                                Featured
                            </span>
                            <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-3">
                                {featuredPost.title}
                            </h2>
                            <p className="text-white/80 max-w-2xl mb-4">{featuredPost.excerpt}</p>
                            <div className="flex items-center gap-4 text-white/70 text-sm">
                                <span className="flex items-center gap-1">
                                    <Calendar size={14} />
                                    {new Date(featuredPost.publishedDate).toLocaleDateString('en-US', {
                                        month: 'short',
                                        day: 'numeric',
                                        year: 'numeric',
                                    })}
                                </span>
                                <span className="flex items-center gap-1">
                                    <Clock size={14} />
                                    {featuredPost.readTime} min read
                                </span>
                            </div>
                        </div>
                    </Link>
                </div>
            </section>

            {/* Category Filter */}
            <section className="pb-8 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-wrap gap-3 justify-center">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === category
                                        ? 'bg-[#778873] text-white'
                                        : 'bg-white text-[#6b7c67] hover:bg-[#D2DCB6]'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Blog Grid */}
            <section className="py-8 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredPosts.slice(0, visiblePosts).map((post) => (
                            <Link
                                key={post.id}
                                to={`/blog/${post.slug}`}
                                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={post.featuredImage}
                                        alt={post.title}
                                        className="w-full h-52 object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 text-xs font-medium text-[#778873] rounded-full">
                                        {post.category}
                                    </span>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-lg font-semibold text-[#2d3a29] mb-2 line-clamp-2 group-hover:text-[#778873] transition-colors">
                                        {post.title}
                                    </h3>
                                    <p className="text-sm text-[#6b7c67] mb-4 line-clamp-3">{post.excerpt}</p>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <img
                                                src={post.authorAvatar}
                                                alt={post.author}
                                                className="w-8 h-8 rounded-full object-cover"
                                            />
                                            <span className="text-sm text-[#6b7c67]">{post.author}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs text-[#6b7c67]">
                                            <span>{post.readTime} min</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Load More */}
                    {visiblePosts < filteredPosts.length && (
                        <div className="text-center mt-12">
                            <button
                                onClick={loadMore}
                                className="inline-flex items-center gap-2 px-8 py-3 bg-[#778873] text-white font-semibold rounded-full hover:bg-[#2d3a29] transition-colors"
                            >
                                Load More Posts
                                <ArrowRight size={18} />
                            </button>
                        </div>
                    )}

                    {filteredPosts.length === 0 && (
                        <div className="text-center py-12">
                            <p className="text-[#6b7c67]">No articles found matching your criteria.</p>
                        </div>
                    )}
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default BlogPage;
