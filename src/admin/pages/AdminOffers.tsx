import { useState } from 'react';
import {
    Plus,
    Search,
    Edit2,
    Copy,
    Trash2,
    Percent,
    DollarSign,
    Gift,
    Calendar,
    Tag,
    X,
    Upload,
    RefreshCw,
    Eye,
    TrendingUp,
    BarChart3,
} from 'lucide-react';
import { format, parseISO, isFuture, isPast } from 'date-fns';
import { villas } from '@/data/villas';
import { formatCurrency } from '@/utils/booking';
import { toast } from '@/hooks/use-toast';

// Mock offers data
const mockOffers = [
    {
        id: '1',
        title: 'Early Bird Special',
        description: 'Book 30 days in advance and save 20%',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=600&h=200&fit=crop',
        discountType: 'percentage' as const,
        discountValue: 20,
        validFrom: '2024-12-01',
        validUntil: '2025-03-31',
        applicableVillas: 'all',
        promoCode: 'EARLYBIRD20',
        isActive: true,
        usageCount: 45,
        showOnHomepage: true,
    },
    {
        id: '2',
        title: 'Long Stay Discount',
        description: 'Stay 7+ nights and get a flat discount',
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=600&h=200&fit=crop',
        discountType: 'fixed' as const,
        discountValue: 500000,
        validFrom: '2024-12-01',
        validUntil: '2025-06-30',
        applicableVillas: ['1', '2'],
        promoCode: 'LONGSTAY500',
        isActive: true,
        usageCount: 23,
        minimumNights: 7,
        showOnHomepage: false,
    },
    {
        id: '3',
        title: 'New Year Special',
        description: 'Celebrate New Year in paradise',
        image: 'https://images.unsplash.com/photo-1467803738586-46b7eb7b16a1?w=600&h=200&fit=crop',
        discountType: 'percentage' as const,
        discountValue: 15,
        validFrom: '2024-12-20',
        validUntil: '2025-01-15',
        applicableVillas: 'all',
        promoCode: 'NEWYEAR2025',
        isActive: false,
        usageCount: 0,
        showOnHomepage: true,
    },
];

type Offer = typeof mockOffers[0];

// Offer Card Component
const OfferCard = ({
    offer,
    onEdit,
    onDuplicate,
    onDelete,
    onToggle,
    onViewAnalytics,
}: {
    offer: Offer;
    onEdit: () => void;
    onDuplicate: () => void;
    onDelete: () => void;
    onToggle: () => void;
    onViewAnalytics: () => void;
}) => {
    const isExpired = isPast(parseISO(offer.validUntil));
    const villaNames = offer.applicableVillas === 'all'
        ? 'All Villas'
        : (offer.applicableVillas as string[]).map(id => villas.find(v => v.id === id)?.name).join(', ');

    return (
        <div className={`admin-card overflow-hidden ${!offer.isActive || isExpired ? 'opacity-70' : ''}`}>
            {/* Banner */}
            <div className="relative h-32">
                <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 flex gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${offer.discountType === 'percentage'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-green-100 text-green-700'
                        }`}>
                        {offer.discountType === 'percentage' ? <Percent size={12} className="inline mr-1" /> : <DollarSign size={12} className="inline mr-1" />}
                        {offer.discountType === 'percentage' ? `${offer.discountValue}% OFF` : `IDR ${(offer.discountValue / 1000).toFixed(0)}K OFF`}
                    </span>
                </div>
                {isExpired && (
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">
                        Expired
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                    <div>
                        <h3 className="font-semibold text-[#2d3a29]">{offer.title}</h3>
                        <p className="text-sm text-[#6b7c67] mt-1 line-clamp-2">{offer.description}</p>
                    </div>
                    <button
                        onClick={onToggle}
                        className={`relative w-12 h-6 rounded-full transition-colors ${offer.isActive && !isExpired ? 'bg-[#A1BC98]' : 'bg-gray-300'
                            }`}
                    >
                        <div
                            className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${offer.isActive && !isExpired ? 'translate-x-7' : 'translate-x-1'
                                }`}
                        />
                    </button>
                </div>

                {/* Details */}
                <div className="space-y-2 text-sm mb-4">
                    <div className="flex items-center gap-2 text-[#6b7c67]">
                        <Calendar size={14} />
                        <span>
                            {format(parseISO(offer.validFrom), 'MMM d')} - {format(parseISO(offer.validUntil), 'MMM d, yyyy')}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-[#6b7c67]">
                        <Gift size={14} />
                        <span className="truncate">{villaNames}</span>
                    </div>
                    {offer.promoCode && (
                        <div className="flex items-center gap-2">
                            <Tag size={14} className="text-[#778873]" />
                            <code className="bg-[#F1F3E0] px-2 py-1 rounded text-xs font-mono">{offer.promoCode}</code>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-between py-3 border-t border-[#d4dbc8]">
                    <span className="text-sm text-[#6b7c67]">Used {offer.usageCount} times</span>
                    <button
                        onClick={onViewAnalytics}
                        className="text-sm text-[#778873] hover:text-[#2d3a29] flex items-center gap-1"
                    >
                        <BarChart3 size={14} />
                        Analytics
                    </button>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-3 border-t border-[#d4dbc8]">
                    <button onClick={onEdit} className="flex-1 admin-btn admin-btn-outline py-2 text-sm">
                        <Edit2 size={14} />
                        Edit
                    </button>
                    <button onClick={onDuplicate} className="p-2 hover:bg-[#F1F3E0] rounded-lg text-[#778873]">
                        <Copy size={16} />
                    </button>
                    <button onClick={onDelete} className="p-2 hover:bg-red-50 rounded-lg text-red-500">
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

// Create/Edit Offer Modal
const OfferModal = ({
    offer,
    isOpen,
    onClose,
    onSave,
}: {
    offer: Offer | null;
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => void;
}) => {
    const [formData, setFormData] = useState({
        title: offer?.title || '',
        description: offer?.description || '',
        discountType: offer?.discountType || 'percentage',
        discountValue: offer?.discountValue || 10,
        validFrom: offer?.validFrom || '',
        validUntil: offer?.validUntil || '',
        applicableVillas: offer?.applicableVillas || 'all',
        promoCode: offer?.promoCode || '',
        showOnHomepage: offer?.showOnHomepage || false,
        minimumNights: 1,
        minimumBookingValue: 0,
        maxUses: 0,
        isPublicCode: true,
        terms: '',
    });

    if (!isOpen) return null;

    const generatePromoCode = () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        let code = '';
        for (let i = 0; i < 8; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        setFormData({ ...formData, promoCode: code });
    };

    const handleSave = () => {
        if (!formData.title || !formData.validFrom || !formData.validUntil) {
            toast({ title: 'Missing fields', description: 'Please fill required fields', variant: 'destructive' });
            return;
        }
        onSave(formData);
        toast({ title: 'Offer saved', description: 'The offer has been saved successfully.' });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-[#d4dbc8] flex items-center justify-between">
                    <h2 className="text-xl font-bold text-[#2d3a29]">
                        {offer ? 'Edit Offer' : 'Create New Offer'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-[#F1F3E0] rounded-lg">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Offer Details */}
                    <div>
                        <h3 className="font-semibold text-[#2d3a29] mb-4 flex items-center gap-2">
                            <Gift size={18} className="text-[#778873]" />
                            Offer Details
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Offer Title *</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="admin-input"
                                    placeholder="e.g., Early Bird Special"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="admin-input"
                                    rows={3}
                                    placeholder="Describe the offer..."
                                />
                            </div>
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="showOnHomepage"
                                    checked={formData.showOnHomepage}
                                    onChange={(e) => setFormData({ ...formData, showOnHomepage: e.target.checked })}
                                    className="w-4 h-4 rounded border-[#d4dbc8] text-[#778873]"
                                />
                                <label htmlFor="showOnHomepage" className="text-sm text-[#6b7c67]">
                                    Display on homepage
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Discount Configuration */}
                    <div className="pt-4 border-t border-[#d4dbc8]">
                        <h3 className="font-semibold text-[#2d3a29] mb-4 flex items-center gap-2">
                            <Percent size={18} className="text-[#778873]" />
                            Discount Configuration
                        </h3>
                        <div className="space-y-4">
                            <div className="flex gap-4">
                                {[
                                    { value: 'percentage', label: 'Percentage Discount', icon: Percent },
                                    { value: 'fixed', label: 'Fixed Amount', icon: DollarSign },
                                ].map((type) => (
                                    <label
                                        key={type.value}
                                        className={`flex-1 flex items-center gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${formData.discountType === type.value
                                                ? 'border-[#778873] bg-[#A1BC98]/20'
                                                : 'border-[#d4dbc8] hover:border-[#A1BC98]'
                                            }`}
                                    >
                                        <input
                                            type="radio"
                                            name="discountType"
                                            value={type.value}
                                            checked={formData.discountType === type.value}
                                            onChange={(e) => setFormData({ ...formData, discountType: e.target.value as any })}
                                            className="hidden"
                                        />
                                        <type.icon size={20} className="text-[#778873]" />
                                        <span className="text-sm font-medium">{type.label}</span>
                                    </label>
                                ))}
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">
                                        Discount Value {formData.discountType === 'percentage' ? '(%)' : '(IDR)'}
                                    </label>
                                    <input
                                        type="number"
                                        value={formData.discountValue}
                                        onChange={(e) => setFormData({ ...formData, discountValue: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Min. Nights</label>
                                    <input
                                        type="number"
                                        value={formData.minimumNights}
                                        onChange={(e) => setFormData({ ...formData, minimumNights: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Min. Booking (IDR)</label>
                                    <input
                                        type="number"
                                        value={formData.minimumBookingValue}
                                        onChange={(e) => setFormData({ ...formData, minimumBookingValue: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Validity */}
                    <div className="pt-4 border-t border-[#d4dbc8]">
                        <h3 className="font-semibold text-[#2d3a29] mb-4 flex items-center gap-2">
                            <Calendar size={18} className="text-[#778873]" />
                            Validity & Restrictions
                        </h3>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Valid From *</label>
                                <input
                                    type="date"
                                    value={formData.validFrom}
                                    onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
                                    className="admin-input"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Valid Until *</label>
                                <input
                                    type="date"
                                    value={formData.validUntil}
                                    onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                                    className="admin-input"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#2d3a29] mb-2">Applicable Villas</label>
                            <select
                                value={formData.applicableVillas === 'all' ? 'all' : 'specific'}
                                onChange={(e) => setFormData({
                                    ...formData,
                                    applicableVillas: e.target.value === 'all' ? 'all' : []
                                })}
                                className="admin-input"
                            >
                                <option value="all">All Villas</option>
                                <option value="specific">Specific Villas</option>
                            </select>
                        </div>
                    </div>

                    {/* Promo Code */}
                    <div className="pt-4 border-t border-[#d4dbc8]">
                        <h3 className="font-semibold text-[#2d3a29] mb-4 flex items-center gap-2">
                            <Tag size={18} className="text-[#778873]" />
                            Promo Code
                        </h3>
                        <div className="flex gap-3">
                            <input
                                type="text"
                                value={formData.promoCode}
                                onChange={(e) => setFormData({ ...formData, promoCode: e.target.value.toUpperCase() })}
                                className="admin-input flex-1 font-mono"
                                placeholder="PROMOCODE"
                            />
                            <button onClick={generatePromoCode} className="admin-btn admin-btn-outline">
                                <RefreshCw size={16} />
                                Generate
                            </button>
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                            <input
                                type="checkbox"
                                id="isPublicCode"
                                checked={formData.isPublicCode}
                                onChange={(e) => setFormData({ ...formData, isPublicCode: e.target.checked })}
                                className="w-4 h-4 rounded border-[#d4dbc8] text-[#778873]"
                            />
                            <label htmlFor="isPublicCode" className="text-sm text-[#6b7c67]">
                                Make code public (show on website)
                            </label>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-[#d4dbc8] flex justify-end gap-3">
                    <button onClick={onClose} className="admin-btn admin-btn-outline">Cancel</button>
                    <button onClick={handleSave} className="admin-btn admin-btn-primary">Save Offer</button>
                </div>
            </div>
        </div>
    );
};

// Analytics Modal
const AnalyticsModal = ({
    offer,
    isOpen,
    onClose,
}: {
    offer: Offer | null;
    isOpen: boolean;
    onClose: () => void;
}) => {
    if (!isOpen || !offer) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
                <div className="p-6 border-b border-[#d4dbc8] flex items-center justify-between">
                    <h2 className="text-xl font-bold text-[#2d3a29]">Offer Analytics</h2>
                    <button onClick={onClose} className="p-2 hover:bg-[#F1F3E0] rounded-lg">
                        <X size={20} />
                    </button>
                </div>
                <div className="p-6">
                    <h3 className="font-semibold mb-4">{offer.title}</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="admin-card p-4 text-center">
                            <p className="text-2xl font-bold text-[#778873]">1,234</p>
                            <p className="text-xs text-[#6b7c67]">Total Views</p>
                        </div>
                        <div className="admin-card p-4 text-center">
                            <p className="text-2xl font-bold text-[#778873]">{offer.usageCount}</p>
                            <p className="text-xs text-[#6b7c67]">Redemptions</p>
                        </div>
                        <div className="admin-card p-4 text-center">
                            <p className="text-xl font-bold text-[#778873]">{formatCurrency(offer.usageCount * 2500000)}</p>
                            <p className="text-xs text-[#6b7c67]">Revenue</p>
                        </div>
                        <div className="admin-card p-4 text-center">
                            <p className="text-2xl font-bold text-[#778873]">{(offer.usageCount / 12.34).toFixed(1)}%</p>
                            <p className="text-xs text-[#6b7c67]">Conversion</p>
                        </div>
                    </div>
                    <div className="bg-[#F1F3E0] rounded-lg p-8 text-center text-[#6b7c67]">
                        <BarChart3 size={40} className="mx-auto mb-3 text-[#778873]" />
                        <p>Daily redemption chart would go here</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Main Offers Page
const AdminOffers = () => {
    const [offers, setOffers] = useState(mockOffers);
    const [filter, setFilter] = useState<'active' | 'all' | 'expired'>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [analyticsOpen, setAnalyticsOpen] = useState(false);
    const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);

    const filteredOffers = offers.filter((offer) => {
        const matchesSearch = offer.title.toLowerCase().includes(searchQuery.toLowerCase());
        const isExpired = isPast(parseISO(offer.validUntil));

        switch (filter) {
            case 'active':
                return matchesSearch && offer.isActive && !isExpired;
            case 'expired':
                return matchesSearch && isExpired;
            default:
                return matchesSearch;
        }
    });

    const handleEdit = (offer: Offer) => {
        setSelectedOffer(offer);
        setModalOpen(true);
    };

    const handleCreate = () => {
        setSelectedOffer(null);
        setModalOpen(true);
    };

    const handleDuplicate = (offer: Offer) => {
        const newOffer = { ...offer, id: Date.now().toString(), title: `${offer.title} (Copy)`, usageCount: 0 };
        setOffers([...offers, newOffer]);
        toast({ title: 'Offer duplicated', description: 'A copy has been created.' });
    };

    const handleDelete = (offer: Offer) => {
        if (window.confirm(`Delete "${offer.title}"?`)) {
            setOffers(offers.filter((o) => o.id !== offer.id));
            toast({ title: 'Offer deleted' });
        }
    };

    const handleToggle = (offer: Offer) => {
        setOffers(offers.map((o) =>
            o.id === offer.id ? { ...o, isActive: !o.isActive } : o
        ));
        toast({ title: offer.isActive ? 'Offer deactivated' : 'Offer activated' });
    };

    const handleViewAnalytics = (offer: Offer) => {
        setSelectedOffer(offer);
        setAnalyticsOpen(true);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#2d3a29]">Special Offers & Promotions</h1>
                    <p className="text-sm text-[#6b7c67]">Manage discounts and promotional campaigns</p>
                </div>
                <button onClick={handleCreate} className="admin-btn admin-btn-primary">
                    <Plus size={18} />
                    Create New Offer
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex gap-2">
                    {[
                        { key: 'all', label: 'All Offers' },
                        { key: 'active', label: 'Active' },
                        { key: 'expired', label: 'Expired' },
                    ].map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => setFilter(tab.key as any)}
                            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === tab.key
                                    ? 'bg-[#778873] text-white'
                                    : 'bg-[#F1F3E0] text-[#2d3a29] hover:bg-[#D2DCB6]'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
                <div className="flex-1 relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7c67]" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search offers..."
                        className="admin-input pl-10"
                    />
                </div>
            </div>

            {/* Offers Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredOffers.map((offer) => (
                    <OfferCard
                        key={offer.id}
                        offer={offer}
                        onEdit={() => handleEdit(offer)}
                        onDuplicate={() => handleDuplicate(offer)}
                        onDelete={() => handleDelete(offer)}
                        onToggle={() => handleToggle(offer)}
                        onViewAnalytics={() => handleViewAnalytics(offer)}
                    />
                ))}
            </div>

            {filteredOffers.length === 0 && (
                <div className="text-center py-12">
                    <Gift size={48} className="mx-auto text-[#d4dbc8] mb-4" />
                    <p className="text-[#6b7c67]">No offers found. Create your first offer!</p>
                </div>
            )}

            {/* Modals */}
            <OfferModal
                offer={selectedOffer}
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                onSave={(data) => console.log('Save offer:', data)}
            />
            <AnalyticsModal
                offer={selectedOffer}
                isOpen={analyticsOpen}
                onClose={() => setAnalyticsOpen(false)}
            />
        </div>
    );
};

export default AdminOffers;
