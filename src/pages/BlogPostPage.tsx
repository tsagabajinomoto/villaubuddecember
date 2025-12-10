import { useParams, Link } from 'react-router-dom';
import {
    Calendar,
    Clock,
    User,
    ChevronRight,
    Facebook,
    Twitter,
    Link as LinkIcon,
    ArrowLeft,
    MessageCircle,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { toast } from '@/hooks/use-toast';

// Mock post content
const mockPostContent = `
## Introduction

Ubud is the cultural heart of Bali, offering visitors a unique blend of ancient traditions, stunning natural beauty, and world-class hospitality. Whether you're here for a spiritual retreat, adventure, or simply to unwind, Ubud has something for everyone.

## 1. Visit the Sacred Monkey Forest

The Sacred Monkey Forest Sanctuary is home to over 700 Balinese long-tailed macaques and is one of Ubud's most popular attractions. Walk through ancient temples and towering banyan trees while these playful monkeys roam freely around you.

> **Pro tip:** Keep your belongings secure and don't bring food into the sanctuary—the monkeys are clever!

## 2. Explore the Tegallalang Rice Terraces

No trip to Ubud is complete without visiting the iconic Tegallalang Rice Terraces. These centuries-old rice paddies showcase the traditional Balinese cooperative irrigation system known as "subak."

## 3. Experience a Traditional Balinese Dance

Watch the mesmerizing Legong or Kecak fire dance at the Ubud Royal Palace. These performances tell ancient Hindu stories through intricate movements and vibrant costumes.

## 4. Take a Cooking Class

Learn to prepare authentic Balinese dishes like nasi goreng, satay, and lawar. Many cooking classes include a morning market visit where you'll learn about local ingredients.

## 5. Find Peace at a Yoga Retreat

Ubud is world-renowned for its yoga and wellness offerings. Join a drop-in class or book a multi-day retreat at one of the many studios and wellness centers.

## Final Thoughts

Ubud truly offers something for every traveler. From ancient temples to modern cafes, jungle adventures to spa treatments, this magical town continues to captivate visitors from around the world. We hope this guide helps you plan your perfect Ubud adventure!
`;

// Related posts
const relatedPosts = [
    {
        slug: 'balinese-culture-traditions',
        title: 'Balinese Culture: Traditions You Should Know',
        image: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=400&h=300&fit=crop',
        category: 'Culture',
    },
    {
        slug: 'hidden-waterfalls-bali',
        title: 'Hidden Waterfalls Near Ubud You Must Visit',
        image: 'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=400&h=300&fit=crop',
        category: 'Ubud Guide',
    },
    {
        slug: 'best-restaurants-ubud',
        title: 'Best Restaurants in Ubud for Every Budget',
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop',
        category: 'Travel Tips',
    },
];

const BlogPostPage = () => {
    const { slug } = useParams();

    // Mock post data (in real app, fetch by slug)
    const post = {
        title: 'Top 10 Things to Do in Ubud: A Complete Guide',
        featuredImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1920&h=1080&fit=crop',
        author: 'Admin StayinUBUD',
        authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        authorBio: 'The StayinUBUD team shares insider tips and local knowledge to help you experience the best of Ubud.',
        category: 'Ubud Guide',
        publishedDate: '2024-12-01',
        readTime: 8,
        content: mockPostContent,
    };

    const handleShare = (platform: string) => {
        const url = window.location.href;
        let shareUrl = '';

        switch (platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`;
                break;
            case 'whatsapp':
                shareUrl = `https://wa.me/?text=${encodeURIComponent(post.title + ' ' + url)}`;
                break;
            case 'copy':
                navigator.clipboard.writeText(url);
                toast({ title: 'Link copied!', description: 'Article link has been copied to clipboard.' });
                return;
        }

        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    };

    return (
        <div className="min-h-screen bg-[#F1F3E0]">
            <Navbar />

            {/* Hero Image */}
            <section className="relative h-[50vh] md:h-[60vh]">
                <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/30" />
            </section>

            <article className="max-w-4xl mx-auto px-4 -mt-32 relative z-10">
                {/* Breadcrumb */}
                <nav className="flex items-center gap-2 text-sm text-white/80 mb-6">
                    <Link to="/" className="hover:text-white">Home</Link>
                    <ChevronRight size={14} />
                    <Link to="/blog" className="hover:text-white">Blog</Link>
                    <ChevronRight size={14} />
                    <span>{post.category}</span>
                </nav>

                {/* Article Card */}
                <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
                    {/* Category Badge */}
                    <span className="inline-block px-3 py-1 bg-[#A1BC98]/30 text-sm font-medium text-[#778873] rounded-full mb-4">
                        {post.category}
                    </span>

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#2d3a29] mb-6">
                        {post.title}
                    </h1>

                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-6 text-sm text-[#6b7c67] mb-8 pb-8 border-b border-[#d4dbc8]">
                        <div className="flex items-center gap-2">
                            <img
                                src={post.authorAvatar}
                                alt={post.author}
                                className="w-10 h-10 rounded-full object-cover"
                            />
                            <span>{post.author}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            {new Date(post.publishedDate).toLocaleDateString('en-US', {
                                month: 'long',
                                day: 'numeric',
                                year: 'numeric',
                            })}
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={16} />
                            {post.readTime} min read
                        </div>
                    </div>

                    {/* Content */}
                    <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-[#2d3a29] prose-p:text-[#6b7c67] prose-a:text-[#778873] prose-blockquote:border-[#A1BC98] prose-blockquote:bg-[#F1F3E0] prose-blockquote:rounded-lg prose-blockquote:p-4">
                        {post.content.split('\n\n').map((paragraph, index) => {
                            if (paragraph.startsWith('## ')) {
                                return <h2 key={index} className="mt-8 mb-4 text-2xl font-bold">{paragraph.replace('## ', '')}</h2>;
                            }
                            if (paragraph.startsWith('> ')) {
                                return <blockquote key={index} className="my-6">{paragraph.replace('> ', '')}</blockquote>;
                            }
                            return <p key={index} className="mb-4">{paragraph}</p>;
                        })}
                    </div>

                    {/* Share Buttons */}
                    <div className="flex items-center gap-4 mt-8 pt-8 border-t border-[#d4dbc8]">
                        <span className="text-sm font-medium text-[#2d3a29]">Share:</span>
                        <button
                            onClick={() => handleShare('facebook')}
                            className="w-10 h-10 bg-[#F1F3E0] rounded-full flex items-center justify-center text-[#778873] hover:bg-[#3b5998] hover:text-white transition-colors"
                        >
                            <Facebook size={18} />
                        </button>
                        <button
                            onClick={() => handleShare('twitter')}
                            className="w-10 h-10 bg-[#F1F3E0] rounded-full flex items-center justify-center text-[#778873] hover:bg-[#1da1f2] hover:text-white transition-colors"
                        >
                            <Twitter size={18} />
                        </button>
                        <button
                            onClick={() => handleShare('whatsapp')}
                            className="w-10 h-10 bg-[#F1F3E0] rounded-full flex items-center justify-center text-[#778873] hover:bg-[#25D366] hover:text-white transition-colors"
                        >
                            <MessageCircle size={18} />
                        </button>
                        <button
                            onClick={() => handleShare('copy')}
                            className="w-10 h-10 bg-[#F1F3E0] rounded-full flex items-center justify-center text-[#778873] hover:bg-[#778873] hover:text-white transition-colors"
                        >
                            <LinkIcon size={18} />
                        </button>
                    </div>

                    {/* Author Bio */}
                    <div className="mt-8 p-6 bg-[#F1F3E0] rounded-xl flex items-start gap-4">
                        <img
                            src={post.authorAvatar}
                            alt={post.author}
                            className="w-16 h-16 rounded-full object-cover"
                        />
                        <div>
                            <h4 className="font-semibold text-[#2d3a29]">{post.author}</h4>
                            <p className="text-sm text-[#6b7c67] mt-1">{post.authorBio}</p>
                        </div>
                    </div>
                </div>

                {/* Related Posts */}
                <section className="py-12">
                    <h3 className="text-2xl font-serif font-bold text-[#2d3a29] mb-8">Related Articles</h3>
                    <div className="grid md:grid-cols-3 gap-6">
                        {relatedPosts.map((post) => (
                            <Link
                                key={post.slug}
                                to={`/blog/${post.slug}`}
                                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <span className="absolute top-3 left-3 px-2 py-1 bg-white/90 text-xs font-medium text-[#778873] rounded-full">
                                        {post.category}
                                    </span>
                                </div>
                                <div className="p-4">
                                    <h4 className="font-semibold text-[#2d3a29] line-clamp-2 group-hover:text-[#778873] transition-colors">
                                        {post.title}
                                    </h4>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Newsletter CTA */}
                <section className="bg-[#778873] rounded-2xl p-8 text-center mb-12">
                    <h3 className="text-2xl font-serif font-bold text-white mb-2">
                        Subscribe to Our Newsletter
                    </h3>
                    <p className="text-white/80 mb-6">
                        Get travel tips and exclusive offers delivered to your inbox
                    </p>
                    <div className="flex gap-3 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Your email"
                            className="flex-1 px-4 py-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-[#A1BC98]"
                        />
                        <button className="px-6 py-3 bg-[#2d3a29] text-white font-semibold rounded-lg hover:bg-black transition-colors">
                            Subscribe
                        </button>
                    </div>
                </section>
            </article>

            <Footer />
        </div>
    );
};

export default BlogPostPage;
