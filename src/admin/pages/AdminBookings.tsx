import { useState } from 'react';
import {
    Plus,
    Search,
    Download,
    Filter,
    ChevronDown,
    Eye,
    Edit2,
    X,
    Mail,
    Phone,
    Calendar,
    Users,
    CreditCard,
    FileText,
    Printer,
    CheckCircle2,
    Clock,
    XCircle,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { format, parseISO, isFuture, isPast, isToday } from 'date-fns';
import { recentBookings } from '../data/adminData';
import { villas } from '@/data/villas';
import { formatCurrency } from '@/utils/booking';
import { toast } from '@/hooks/use-toast';

// Booking type
type Booking = typeof recentBookings[0];

// Tab options
const tabs = [
    { key: 'all', label: 'All Bookings' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'current', label: 'Current' },
    { key: 'past', label: 'Past' },
    { key: 'cancelled', label: 'Cancelled' },
];

// Status config
const statusConfig = {
    confirmed: { label: 'Confirmed', icon: CheckCircle2, className: 'bg-green-100 text-green-700' },
    pending: { label: 'Pending', icon: Clock, className: 'bg-yellow-100 text-yellow-700' },
    cancelled: { label: 'Cancelled', icon: XCircle, className: 'bg-red-100 text-red-700' },
};

// Booking Detail Modal
const BookingDetailModal = ({
    booking,
    isOpen,
    onClose,
}: {
    booking: Booking | null;
    isOpen: boolean;
    onClose: () => void;
}) => {
    const [status, setStatus] = useState(booking?.status || 'confirmed');

    if (!isOpen || !booking) return null;

    const villa = villas.find((v) => v.id === booking.villaId);
    const nights = Math.ceil(
        (new Date(booking.checkOut).getTime() - new Date(booking.checkIn).getTime()) / (1000 * 60 * 60 * 24)
    );

    const handleStatusChange = (newStatus: string) => {
        setStatus(newStatus as any);
        toast({ title: 'Status updated', description: `Booking status changed to ${newStatus}` });
    };

    const handleContactGuest = () => {
        window.location.href = `mailto:guest@example.com?subject=Booking ${booking.id}`;
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
                {/* Header */}
                <div className="p-6 border-b border-[#d4dbc8] flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-[#2d3a29]">Booking Details</h2>
                        <p className="text-sm text-[#6b7c67] font-mono">{booking.id}</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-[#F1F3E0] rounded-lg">
                        <X size={20} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Left Column */}
                        <div className="space-y-6">
                            {/* Guest Information */}
                            <div className="admin-card p-4">
                                <h3 className="font-semibold text-[#2d3a29] mb-4 flex items-center gap-2">
                                    <Users size={18} className="text-[#778873]" />
                                    Guest Information
                                </h3>
                                <div className="space-y-3">
                                    <div>
                                        <p className="text-sm text-[#6b7c67]">Name</p>
                                        <p className="font-medium">{booking.guestName}</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-[#6b7c67]">Email</p>
                                        <p className="font-medium">guest@example.com</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-[#6b7c67]">Phone</p>
                                        <p className="font-medium">+62 812 3456 7890</p>
                                    </div>
                                    <div>
                                        <p className="text-sm text-[#6b7c67]">Special Requests</p>
                                        <p className="text-sm">Late check-in requested (around 10 PM)</p>
                                    </div>
                                    <button
                                        onClick={handleContactGuest}
                                        className="w-full admin-btn admin-btn-outline mt-2"
                                    >
                                        <Mail size={16} />
                                        Contact Guest
                                    </button>
                                </div>
                            </div>

                            {/* Payment Information */}
                            <div className="admin-card p-4">
                                <h3 className="font-semibold text-[#2d3a29] mb-4 flex items-center gap-2">
                                    <CreditCard size={18} className="text-[#778873]" />
                                    Payment Information
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-[#6b7c67]">Method</span>
                                        <span className="font-medium">Credit Card</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-[#6b7c67]">Status</span>
                                        <span className="text-green-600 font-medium">Paid</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-[#6b7c67]">Transaction ID</span>
                                        <span className="font-mono text-sm">TXN-{booking.id.replace('SU-', '')}</span>
                                    </div>
                                    <button className="w-full admin-btn admin-btn-outline mt-2">
                                        <FileText size={16} />
                                        Download Receipt
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-6">
                            {/* Booking Summary */}
                            <div className="admin-card p-4">
                                <h3 className="font-semibold text-[#2d3a29] mb-4 flex items-center gap-2">
                                    <Calendar size={18} className="text-[#778873]" />
                                    Booking Summary
                                </h3>
                                {villa && (
                                    <div className="flex gap-3 mb-4 pb-4 border-b border-[#d4dbc8]">
                                        <img
                                            src={villa.images[0]}
                                            alt={villa.name}
                                            className="w-20 h-20 object-cover rounded-lg"
                                        />
                                        <div>
                                            <p className="font-semibold">{villa.name}</p>
                                            <p className="text-sm text-[#6b7c67]">{villa.location}</p>
                                        </div>
                                    </div>
                                )}
                                <div className="space-y-3 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-[#6b7c67]">Check-in</span>
                                        <span className="font-medium">{format(parseISO(booking.checkIn), 'MMM d, yyyy')}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#6b7c67]">Check-out</span>
                                        <span className="font-medium">{format(parseISO(booking.checkOut), 'MMM d, yyyy')}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#6b7c67]">Nights</span>
                                        <span className="font-medium">{nights}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#6b7c67]">Guests</span>
                                        <span className="font-medium">2 adults</span>
                                    </div>
                                    <div className="flex justify-between items-center pt-3 border-t border-[#d4dbc8]">
                                        <span className="text-[#6b7c67]">Status</span>
                                        <select
                                            value={status}
                                            onChange={(e) => handleStatusChange(e.target.value)}
                                            className={`px-3 py-1 rounded-full text-sm font-medium border-0 ${statusConfig[status as keyof typeof statusConfig].className}`}
                                        >
                                            <option value="confirmed">Confirmed</option>
                                            <option value="pending">Pending</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Price Breakdown */}
                            <div className="admin-card p-4">
                                <h3 className="font-semibold text-[#2d3a29] mb-4">Price Breakdown</h3>
                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-[#6b7c67]">
                                            {formatCurrency(villa?.pricePerNight || 0)} x {nights} nights
                                        </span>
                                        <span>{formatCurrency((villa?.pricePerNight || 0) * nights)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#6b7c67]">Cleaning fee</span>
                                        <span>{formatCurrency(villa?.cleaningFee || 0)}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-[#6b7c67]">Service fee</span>
                                        <span>{formatCurrency(villa?.serviceFee || 0)}</span>
                                    </div>
                                    <div className="flex justify-between pt-3 border-t border-[#d4dbc8] font-bold text-base">
                                        <span>Total</span>
                                        <span className="text-[#778873]">{formatCurrency(booking.total)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
                <div className="p-6 border-t border-[#d4dbc8] flex flex-wrap gap-3">
                    <button className="admin-btn admin-btn-outline">
                        <Edit2 size={16} />
                        Change Dates
                    </button>
                    <button className="admin-btn admin-btn-outline">
                        <Mail size={16} />
                        Send Confirmation
                    </button>
                    <button className="admin-btn admin-btn-outline">
                        <Printer size={16} />
                        Print Booking
                    </button>
                    {status !== 'cancelled' && (
                        <button
                            onClick={() => handleStatusChange('cancelled')}
                            className="admin-btn admin-btn-outline text-red-600 border-red-200 hover:bg-red-50"
                        >
                            <XCircle size={16} />
                            Cancel Booking
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

// Manual Booking Modal
const ManualBookingModal = ({
    isOpen,
    onClose,
}: {
    isOpen: boolean;
    onClose: () => void;
}) => {
    const [selectedVilla, setSelectedVilla] = useState('');
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guestName, setGuestName] = useState('');
    const [guestEmail, setGuestEmail] = useState('');
    const [guestPhone, setGuestPhone] = useState('');

    if (!isOpen) return null;

    const handleCreate = () => {
        if (!selectedVilla || !checkIn || !checkOut || !guestName) {
            toast({ title: 'Missing fields', description: 'Please fill all required fields', variant: 'destructive' });
            return;
        }
        toast({ title: 'Booking created', description: 'Manual booking has been added.' });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                <div className="p-6 border-b border-[#d4dbc8] flex items-center justify-between">
                    <h2 className="text-xl font-bold text-[#2d3a29]">Create Manual Booking</h2>
                    <button onClick={onClose} className="p-2 hover:bg-[#F1F3E0] rounded-lg">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-5">
                    {/* Villa Selection */}
                    <div>
                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Select Villa *</label>
                        <select
                            value={selectedVilla}
                            onChange={(e) => setSelectedVilla(e.target.value)}
                            className="admin-input"
                        >
                            <option value="">Choose a villa...</option>
                            {villas.map((villa) => (
                                <option key={villa.id} value={villa.id}>
                                    {villa.name} - {formatCurrency(villa.pricePerNight)}/night
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Dates */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-[#2d3a29] mb-2">Check-in Date *</label>
                            <input
                                type="date"
                                value={checkIn}
                                onChange={(e) => setCheckIn(e.target.value)}
                                className="admin-input"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-[#2d3a29] mb-2">Check-out Date *</label>
                            <input
                                type="date"
                                value={checkOut}
                                onChange={(e) => setCheckOut(e.target.value)}
                                className="admin-input"
                            />
                        </div>
                    </div>

                    {/* Guest Info */}
                    <div className="pt-4 border-t border-[#d4dbc8]">
                        <h3 className="font-semibold text-[#2d3a29] mb-4">Guest Information</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Full Name *</label>
                                <input
                                    type="text"
                                    value={guestName}
                                    onChange={(e) => setGuestName(e.target.value)}
                                    className="admin-input"
                                    placeholder="Guest name"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Email</label>
                                    <input
                                        type="email"
                                        value={guestEmail}
                                        onChange={(e) => setGuestEmail(e.target.value)}
                                        className="admin-input"
                                        placeholder="guest@email.com"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        value={guestPhone}
                                        onChange={(e) => setGuestPhone(e.target.value)}
                                        className="admin-input"
                                        placeholder="+62..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Notes */}
                    <div>
                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Notes</label>
                        <textarea className="admin-input" rows={3} placeholder="Any special notes..." />
                    </div>
                </div>

                <div className="p-6 border-t border-[#d4dbc8] flex justify-end gap-3">
                    <button onClick={onClose} className="admin-btn admin-btn-outline">
                        Cancel
                    </button>
                    <button onClick={handleCreate} className="admin-btn admin-btn-primary">
                        Create Booking
                    </button>
                </div>
            </div>
        </div>
    );
};

// Main Booking Management Page
const AdminBookings = () => {
    const [activeTab, setActiveTab] = useState('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
    const [detailModalOpen, setDetailModalOpen] = useState(false);
    const [manualBookingOpen, setManualBookingOpen] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage, setPerPage] = useState(10);

    // Filter bookings
    const filteredBookings = recentBookings.filter((booking) => {
        const matchesSearch =
            booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            booking.guestName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            booking.villaName.toLowerCase().includes(searchQuery.toLowerCase());

        const checkInDate = parseISO(booking.checkIn);
        const checkOutDate = parseISO(booking.checkOut);
        const now = new Date();

        switch (activeTab) {
            case 'upcoming':
                return matchesSearch && isFuture(checkInDate) && booking.status !== 'cancelled';
            case 'current':
                return matchesSearch && isPast(checkInDate) && isFuture(checkOutDate) && booking.status !== 'cancelled';
            case 'past':
                return matchesSearch && isPast(checkOutDate) && booking.status !== 'cancelled';
            case 'cancelled':
                return matchesSearch && booking.status === 'cancelled';
            default:
                return matchesSearch;
        }
    });

    // Pagination
    const totalPages = Math.ceil(filteredBookings.length / perPage);
    const paginatedBookings = filteredBookings.slice(
        (currentPage - 1) * perPage,
        currentPage * perPage
    );

    const handleViewBooking = (booking: Booking) => {
        setSelectedBooking(booking);
        setDetailModalOpen(true);
    };

    const handleExportCSV = () => {
        toast({ title: 'Export started', description: 'CSV file will download shortly.' });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#2d3a29]">Booking Management</h1>
                    <p className="text-sm text-[#6b7c67]">Manage all villa bookings</p>
                </div>
                <div className="flex gap-3">
                    <button onClick={handleExportCSV} className="admin-btn admin-btn-outline">
                        <Download size={16} />
                        Export CSV
                    </button>
                    <button
                        onClick={() => setManualBookingOpen(true)}
                        className="admin-btn admin-btn-primary"
                    >
                        <Plus size={18} />
                        Manual Booking
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-[#d4dbc8] pb-4">
                {tabs.map((tab) => (
                    <button
                        key={tab.key}
                        onClick={() => {
                            setActiveTab(tab.key);
                            setCurrentPage(1);
                        }}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.key
                                ? 'bg-[#778873] text-white'
                                : 'bg-[#F1F3E0] text-[#2d3a29] hover:bg-[#D2DCB6]'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Search */}
            <div className="flex gap-4">
                <div className="flex-1 relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7c67]" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search by booking ID, guest name, villa..."
                        className="admin-input pl-10"
                    />
                </div>
                <select
                    value={perPage}
                    onChange={(e) => {
                        setPerPage(Number(e.target.value));
                        setCurrentPage(1);
                    }}
                    className="admin-input w-32"
                >
                    <option value={10}>10 per page</option>
                    <option value={25}>25 per page</option>
                    <option value={50}>50 per page</option>
                </select>
            </div>

            {/* Table */}
            <div className="admin-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="admin-table">
                        <thead>
                            <tr>
                                <th>Booking ID</th>
                                <th>Guest</th>
                                <th>Villa</th>
                                <th>Check-in</th>
                                <th>Check-out</th>
                                <th>Total</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedBookings.map((booking) => {
                                const status = statusConfig[booking.status];
                                const StatusIcon = status.icon;

                                return (
                                    <tr key={booking.id}>
                                        <td className="font-mono text-sm">{booking.id}</td>
                                        <td className="font-medium">{booking.guestName}</td>
                                        <td className="text-[#6b7c67]">{booking.villaName}</td>
                                        <td>{format(parseISO(booking.checkIn), 'MMM d, yyyy')}</td>
                                        <td>{format(parseISO(booking.checkOut), 'MMM d, yyyy')}</td>
                                        <td className="font-semibold">{formatCurrency(booking.total)}</td>
                                        <td>
                                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${status.className}`}>
                                                <StatusIcon size={12} />
                                                {status.label}
                                            </span>
                                        </td>
                                        <td>
                                            <button
                                                onClick={() => handleViewBooking(booking)}
                                                className="p-2 hover:bg-[#F1F3E0] rounded-lg text-[#778873]"
                                            >
                                                <Eye size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between p-4 border-t border-[#d4dbc8]">
                        <p className="text-sm text-[#6b7c67]">
                            Showing {(currentPage - 1) * perPage + 1} to {Math.min(currentPage * perPage, filteredBookings.length)} of {filteredBookings.length} bookings
                        </p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                                className="p-2 rounded-lg hover:bg-[#F1F3E0] disabled:opacity-50"
                            >
                                <ChevronLeft size={16} />
                            </button>
                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map((page) => (
                                <button
                                    key={page}
                                    onClick={() => setCurrentPage(page)}
                                    className={`w-8 h-8 rounded-lg text-sm font-medium ${currentPage === page
                                            ? 'bg-[#778873] text-white'
                                            : 'hover:bg-[#F1F3E0]'
                                        }`}
                                >
                                    {page}
                                </button>
                            ))}
                            <button
                                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                disabled={currentPage === totalPages}
                                className="p-2 rounded-lg hover:bg-[#F1F3E0] disabled:opacity-50"
                            >
                                <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {filteredBookings.length === 0 && (
                <div className="text-center py-12">
                    <p className="text-[#6b7c67]">No bookings found matching your criteria.</p>
                </div>
            )}

            {/* Modals */}
            <BookingDetailModal
                booking={selectedBooking}
                isOpen={detailModalOpen}
                onClose={() => setDetailModalOpen(false)}
            />
            <ManualBookingModal
                isOpen={manualBookingOpen}
                onClose={() => setManualBookingOpen(false)}
            />
        </div>
    );
};

export default AdminBookings;
