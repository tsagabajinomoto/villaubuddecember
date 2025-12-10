import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Download, ZoomIn } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Gallery images data
const galleryImages = [
    { id: 1, src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&h=600&fit=crop', category: 'Villa Exteriors', caption: 'Serenity Pool Villa - Pool View' },
    { id: 2, src: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&h=600&fit=crop', category: 'Villa Interiors', caption: 'Master Bedroom Suite' },
    { id: 3, src: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&h=600&fit=crop', category: 'Ubud Views', caption: 'Tegallalang Rice Terraces' },
    { id: 4, src: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&h=600&fit=crop', category: 'Guest Experiences', caption: 'Traditional Balinese Ceremony' },
    { id: 5, src: 'https://images.unsplash.com/photo-1573790387438-4da905039392?w=800&h=600&fit=crop', category: 'Villa Exteriors', caption: 'Tropical Garden Villa' },
    { id: 6, src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop', category: 'Villa Interiors', caption: 'Living Room with Garden View' },
    { id: 7, src: 'https://images.unsplash.com/photo-1544550581-5f7ceaf7f992?w=800&h=600&fit=crop', category: 'Ubud Views', caption: 'Hidden Waterfall' },
    { id: 8, src: 'https://images.unsplash.com/photo-1529634806980-e9d52f41f28f?w=800&h=600&fit=crop', category: 'Guest Experiences', caption: 'Sunset Dinner' },
    { id: 9, src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop', category: 'Villa Interiors', caption: 'Luxury Bathroom' },
    { id: 10, src: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop', category: 'Villa Exteriors', caption: 'Pool Pavilion' },
    { id: 11, src: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&h=600&fit=crop', category: 'Guest Experiences', caption: 'Balinese Cooking Class' },
    { id: 12, src: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800&h=600&fit=crop', category: 'Ubud Views', caption: 'Sacred Monkey Forest' },
];

const categories = ['All', 'Villa Exteriors', 'Villa Interiors', 'Ubud Views', 'Guest Experiences'];

const GalleryPage = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const filteredImages = activeCategory === 'All'
        ? galleryImages
        : galleryImages.filter((img) => img.category === activeCategory);

    const openLightbox = (index: number) => {
        setCurrentImageIndex(index);
        setLightboxOpen(true);
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        setLightboxOpen(false);
        document.body.style.overflow = '';
    };

    const nextImage = () => {
        setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
    };

    const prevImage = () => {
        setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
        if (e.key === 'Escape') closeLightbox();
    };

    return (
        <div className="min-h-screen bg-[#F1F3E0]">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-24 pb-12 px-4">
                <div className="max-w-6xl mx-auto text-center">
                    <h1 className="text-5xl font-serif font-bold text-[#2d3a29] mb-4">Gallery</h1>
                    <p className="text-xl text-[#6b7c67] max-w-2xl mx-auto">
                        Explore our beautiful villas and the stunning landscapes of Ubud
                    </p>
                </div>
            </section>

            {/* Filter Tabs */}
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

            {/* Photo Grid */}
            <section className="py-8 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
                        {filteredImages.map((image, index) => (
                            <div
                                key={image.id}
                                className="break-inside-avoid relative rounded-xl overflow-hidden shadow-lg group cursor-pointer"
                                onClick={() => openLightbox(index)}
                            >
                                <img
                                    src={image.src}
                                    alt={image.caption}
                                    className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                    <ZoomIn size={32} className="text-white" />
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <p className="text-white text-sm font-medium">{image.caption}</p>
                                    <p className="text-white/70 text-xs">{image.category}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {lightboxOpen && (
                <div
                    className="fixed inset-0 z-50 bg-black flex items-center justify-center"
                    onKeyDown={handleKeyDown}
                    tabIndex={0}
                >
                    {/* Close Button */}
                    <button
                        onClick={closeLightbox}
                        className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors z-10"
                    >
                        <X size={24} />
                    </button>

                    {/* Image Counter */}
                    <div className="absolute top-4 left-4 text-white/80 text-sm">
                        {currentImageIndex + 1} / {filteredImages.length}
                    </div>

                    {/* Previous Button */}
                    <button
                        onClick={prevImage}
                        className="absolute left-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    {/* Image */}
                    <img
                        src={filteredImages[currentImageIndex].src}
                        alt={filteredImages[currentImageIndex].caption}
                        className="max-w-[90vw] max-h-[80vh] object-contain"
                    />

                    {/* Next Button */}
                    <button
                        onClick={nextImage}
                        className="absolute right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
                    >
                        <ChevronRight size={24} />
                    </button>

                    {/* Caption */}
                    <div className="absolute bottom-8 left-0 right-0 text-center">
                        <p className="text-white text-lg font-medium mb-1">
                            {filteredImages[currentImageIndex].caption}
                        </p>
                        <p className="text-white/60 text-sm">
                            {filteredImages[currentImageIndex].category}
                        </p>
                    </div>

                    {/* Download Button */}
                    <a
                        href={filteredImages[currentImageIndex].src}
                        download
                        className="absolute bottom-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-colors"
                    >
                        <Download size={18} />
                    </a>
                </div>
            )}

            <Footer />
        </div>
    );
};

export default GalleryPage;
