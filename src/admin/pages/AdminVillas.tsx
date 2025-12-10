import { useState } from 'react';
import {
    Plus,
    Search,
    Filter,
    Edit2,
    Calendar,
    Trash2,
    Eye,
    MoreVertical,
    X,
    Upload,
    GripVertical,
    Star,
} from 'lucide-react';
import { villas } from '@/data/villas';
import { formatCurrency } from '@/utils/booking';
import { toast } from '@/hooks/use-toast';

// Villa type from data
type Villa = typeof villas[0];

// Status filter options
const statusFilters = [
    { value: 'all', label: 'All Villas' },
    { value: 'available', label: 'Available' },
    { value: 'unavailable', label: 'Unavailable' },
];

// Amenity options
const amenityOptions = [
    'WiFi', 'Air Conditioning', 'Pool', 'Kitchen', 'Parking', 'TV',
    'Washing Machine', 'Garden', 'BBQ', 'Safe', 'Gym', 'Spa',
    'Ocean View', 'Mountain View', 'Balcony', 'Fireplace',
];

// Villa Card Component
const VillaCard = ({
    villa,
    onEdit,
    onViewCalendar,
    onDelete,
    onToggleStatus,
}: {
    villa: Villa & { isAvailable: boolean; monthlyRevenue: number; monthlyBookings: number; occupancy: number };
    onEdit: () => void;
    onViewCalendar: () => void;
    onDelete: () => void;
    onToggleStatus: () => void;
}) => {
    const [showActions, setShowActions] = useState(false);

    return (
        <div className="admin-card overflow-hidden hover:shadow-lg transition-shadow">
            {/* Image */}
            <div className="relative h-48 group">
                <img
                    src={villa.images[0]}
                    alt={villa.name}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button
                        onClick={onEdit}
                        className="p-3 bg-white rounded-full text-[#778873] hover:bg-[#A1BC98] hover:text-white transition-colors"
                    >
                        <Edit2 size={20} />
                    </button>
                </div>
                <div className="absolute top-3 right-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${villa.isAvailable
                            ? 'bg-green-100 text-green-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                        {villa.isAvailable ? 'Available' : 'Unavailable'}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                    <div>
                        <h3 className="font-semibold text-[#2d3a29] text-lg">{villa.name}</h3>
                        <p className="text-xs text-[#6b7c67] font-mono">ID: {villa.id}</p>
                    </div>
                    {/* Toggle Switch */}
                    <button
                        onClick={onToggleStatus}
                        className={`relative w-12 h-6 rounded-full transition-colors ${villa.isAvailable ? 'bg-[#A1BC98]' : 'bg-gray-300'
                            }`}
                    >
                        <div
                            className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${villa.isAvailable ? 'translate-x-7' : 'translate-x-1'
                                }`}
                        />
                    </button>
                </div>

                {/* Quick Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                    <div className="text-center p-2 bg-[#F1F3E0] rounded-lg">
                        <p className="text-lg font-bold text-[#778873]">{villa.monthlyBookings}</p>
                        <p className="text-xs text-[#6b7c67]">Bookings</p>
                    </div>
                    <div className="text-center p-2 bg-[#F1F3E0] rounded-lg">
                        <p className="text-sm font-bold text-[#778873]">{formatCurrency(villa.monthlyRevenue).replace('Rp', '')}</p>
                        <p className="text-xs text-[#6b7c67]">Revenue</p>
                    </div>
                    <div className="text-center p-2 bg-[#F1F3E0] rounded-lg">
                        <p className="text-lg font-bold text-[#778873]">{villa.occupancy}%</p>
                        <p className="text-xs text-[#6b7c67]">Occupancy</p>
                    </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between py-3 border-t border-[#d4dbc8]">
                    <span className="text-sm text-[#6b7c67]">Price/Night</span>
                    <span className="font-bold text-[#2d3a29]">{formatCurrency(villa.pricePerNight)}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-3 border-t border-[#d4dbc8]">
                    <button
                        onClick={onEdit}
                        className="flex-1 admin-btn admin-btn-outline py-2 text-sm"
                    >
                        <Edit2 size={14} />
                        Edit
                    </button>
                    <button
                        onClick={onViewCalendar}
                        className="flex-1 admin-btn admin-btn-outline py-2 text-sm"
                    >
                        <Calendar size={14} />
                        Calendar
                    </button>
                    <button
                        onClick={onDelete}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
};

// Edit Villa Modal Component
const EditVillaModal = ({
    villa,
    isOpen,
    onClose,
    onSave,
}: {
    villa: Villa | null;
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => void;
}) => {
    const [activeTab, setActiveTab] = useState(0);
    const [formData, setFormData] = useState({
        name: villa?.name || '',
        shortDescription: villa?.shortDescription || '',
        description: villa?.description || '',
        pricePerNight: villa?.pricePerNight || 0,
        cleaningFee: villa?.cleaningFee || 0,
        capacity: villa?.capacity || 2,
        bedrooms: villa?.bedrooms || 1,
        bathrooms: villa?.bathrooms || 1,
        amenities: villa?.amenities || [],
        minimumStay: villa?.minimumStay || 1,
    });

    const tabs = ['Basic Info', 'Amenities', 'Images', 'Location & Rules', 'Pricing'];

    if (!isOpen) return null;

    const handleSave = () => {
        onSave(formData);
        toast({ title: 'Villa saved', description: 'Villa details have been updated.' });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-[#d4dbc8] flex items-center justify-between">
                    <h2 className="text-xl font-bold text-[#2d3a29]">
                        {villa ? 'Edit Villa' : 'Add New Villa'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-[#F1F3E0] rounded-lg">
                        <X size={20} />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex border-b border-[#d4dbc8] overflow-x-auto">
                    {tabs.map((tab, index) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(index)}
                            className={`px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors ${activeTab === index
                                    ? 'border-b-2 border-[#778873] text-[#778873]'
                                    : 'text-[#6b7c67] hover:text-[#2d3a29]'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    {/* Tab 1: Basic Info */}
                    {activeTab === 0 && (
                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Villa Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="admin-input"
                                    placeholder="Enter villa name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Short Description</label>
                                <textarea
                                    value={formData.shortDescription}
                                    onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                                    className="admin-input"
                                    rows={2}
                                    placeholder="Brief description for listing cards"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Full Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="admin-input"
                                    rows={5}
                                    placeholder="Detailed villa description"
                                />
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Price/Night (IDR)</label>
                                    <input
                                        type="number"
                                        value={formData.pricePerNight}
                                        onChange={(e) => setFormData({ ...formData, pricePerNight: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Cleaning Fee (IDR)</label>
                                    <input
                                        type="number"
                                        value={formData.cleaningFee}
                                        onChange={(e) => setFormData({ ...formData, cleaningFee: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Max Guests</label>
                                    <input
                                        type="number"
                                        value={formData.capacity}
                                        onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Bedrooms</label>
                                    <input
                                        type="number"
                                        value={formData.bedrooms}
                                        onChange={(e) => setFormData({ ...formData, bedrooms: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Tab 2: Amenities */}
                    {activeTab === 1 && (
                        <div>
                            <p className="text-sm text-[#6b7c67] mb-4">Select available amenities</p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {amenityOptions.map((amenity) => (
                                    <label
                                        key={amenity}
                                        className={`flex items-center gap-2 p-3 rounded-lg border cursor-pointer transition-colors ${formData.amenities.includes(amenity)
                                                ? 'border-[#778873] bg-[#A1BC98]/20'
                                                : 'border-[#d4dbc8] hover:border-[#A1BC98]'
                                            }`}
                                    >
                                        <input
                                            type="checkbox"
                                            checked={formData.amenities.includes(amenity)}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setFormData({ ...formData, amenities: [...formData.amenities, amenity] });
                                                } else {
                                                    setFormData({ ...formData, amenities: formData.amenities.filter((a) => a !== amenity) });
                                                }
                                            }}
                                            className="hidden"
                                        />
                                        <span className="text-sm">{amenity}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Tab 3: Images */}
                    {activeTab === 2 && (
                        <div>
                            <div className="border-2 border-dashed border-[#d4dbc8] rounded-xl p-8 text-center mb-6">
                                <Upload size={40} className="mx-auto text-[#6b7c67] mb-3" />
                                <p className="text-[#2d3a29] font-medium mb-1">Drag & drop images here</p>
                                <p className="text-sm text-[#6b7c67]">or click to browse</p>
                                <input type="file" className="hidden" multiple accept="image/*" />
                            </div>
                            <div className="grid grid-cols-4 gap-4">
                                {villa?.images.map((img, index) => (
                                    <div key={index} className="relative group">
                                        <img src={img} alt="" className="w-full h-24 object-cover rounded-lg" />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-center justify-center gap-2">
                                            <button className="p-1 bg-white rounded text-[#778873]">
                                                <Star size={14} />
                                            </button>
                                            <button className="p-1 bg-white rounded text-[#778873]">
                                                <GripVertical size={14} />
                                            </button>
                                            <button className="p-1 bg-white rounded text-red-500">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                        {index === 0 && (
                                            <span className="absolute top-1 left-1 text-xs bg-[#778873] text-white px-2 py-0.5 rounded">
                                                Featured
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Tab 4: Location & Rules */}
                    {activeTab === 3 && (
                        <div className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Address</label>
                                <textarea className="admin-input" rows={2} placeholder="Full address" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Latitude</label>
                                    <input type="text" className="admin-input" placeholder="-8.5069" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Longitude</label>
                                    <input type="text" className="admin-input" placeholder="115.2625" />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-[#d4dbc8]">
                                <h3 className="font-semibold text-[#2d3a29] mb-4">House Rules</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Check-in Time</label>
                                        <input type="time" className="admin-input" defaultValue="15:00" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Check-out Time</label>
                                        <input type="time" className="admin-input" defaultValue="11:00" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Smoking Policy</label>
                                        <select className="admin-input">
                                            <option>No smoking</option>
                                            <option>Outdoor smoking allowed</option>
                                            <option>Smoking allowed</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Pets Policy</label>
                                        <select className="admin-input">
                                            <option>No pets</option>
                                            <option>Pets allowed</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Tab 5: Pricing & Availability */}
                    {activeTab === 4 && (
                        <div className="space-y-5">
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Minimum Stay (nights)</label>
                                    <input
                                        type="number"
                                        value={formData.minimumStay}
                                        onChange={(e) => setFormData({ ...formData, minimumStay: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Maximum Stay</label>
                                    <input type="number" className="admin-input" defaultValue={30} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Buffer Days</label>
                                    <input type="number" className="admin-input" defaultValue={1} />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-[#d4dbc8]">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-semibold text-[#2d3a29]">Seasonal Pricing</h3>
                                    <button className="admin-btn admin-btn-outline text-sm">
                                        <Plus size={14} />
                                        Add Season Price
                                    </button>
                                </div>
                                <div className="bg-[#F1F3E0] rounded-lg p-4 text-center text-[#6b7c67]">
                                    <p>No seasonal pricing configured.</p>
                                    <p className="text-sm">Click "Add Season Price" to set custom rates for specific dates.</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-[#d4dbc8] flex justify-end gap-3">
                    <button onClick={onClose} className="admin-btn admin-btn-outline">
                        Cancel
                    </button>
                    <button onClick={handleSave} className="admin-btn admin-btn-primary">
                        Save Villa
                    </button>
                </div>
            </div>
        </div>
    );
};

// Main Villa Management Page
const AdminVillas = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [selectedVilla, setSelectedVilla] = useState<Villa | null>(null);

    // Extend villas with additional mock data
    const extendedVillas = villas.map((villa) => ({
        ...villa,
        isAvailable: villa.isAvailable,
        monthlyRevenue: Math.floor(Math.random() * 50000000) + 20000000,
        monthlyBookings: Math.floor(Math.random() * 15) + 5,
        occupancy: Math.floor(Math.random() * 30) + 60,
    }));

    const filteredVillas = extendedVillas.filter((villa) => {
        const matchesSearch = villa.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus =
            statusFilter === 'all' ||
            (statusFilter === 'available' && villa.isAvailable) ||
            (statusFilter === 'unavailable' && !villa.isAvailable);
        return matchesSearch && matchesStatus;
    });

    const handleEdit = (villa: Villa) => {
        setSelectedVilla(villa);
        setEditModalOpen(true);
    };

    const handleAddNew = () => {
        setSelectedVilla(null);
        setEditModalOpen(true);
    };

    const handleDelete = (villa: Villa) => {
        if (window.confirm(`Are you sure you want to delete "${villa.name}"?`)) {
            toast({ title: 'Villa deleted', description: `${villa.name} has been removed.` });
        }
    };

    const handleViewCalendar = (villa: Villa) => {
        window.location.href = `/admin/villas/${villa.id}/calendar`;
    };

    const handleToggleStatus = (villa: Villa) => {
        toast({
            title: villa.isAvailable ? 'Villa marked unavailable' : 'Villa marked available',
            description: `${villa.name} status updated.`,
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#2d3a29]">Villa Management</h1>
                    <p className="text-sm text-[#6b7c67]">Manage your villa properties</p>
                </div>
                <button onClick={handleAddNew} className="admin-btn admin-btn-primary">
                    <Plus size={18} />
                    Add New Villa
                </button>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7c67]" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search villas..."
                        className="admin-input pl-10"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="admin-input w-48"
                >
                    {statusFilters.map((filter) => (
                        <option key={filter.value} value={filter.value}>
                            {filter.label}
                        </option>
                    ))}
                </select>
            </div>

            {/* Villa Grid */}
            <div className="grid md:grid-cols-2 gap-6">
                {filteredVillas.map((villa) => (
                    <VillaCard
                        key={villa.id}
                        villa={villa}
                        onEdit={() => handleEdit(villa)}
                        onViewCalendar={() => handleViewCalendar(villa)}
                        onDelete={() => handleDelete(villa)}
                        onToggleStatus={() => handleToggleStatus(villa)}
                    />
                ))}
            </div>

            {filteredVillas.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-[#6b7c67]">No villas found matching your criteria.</p>
                </div>
            )}

            {/* Edit Modal */}
            <EditVillaModal
                villa={selectedVilla}
                isOpen={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                onSave={(data) => console.log('Save villa:', data)}
            />
        </div>
    );
};

export default AdminVillas;
