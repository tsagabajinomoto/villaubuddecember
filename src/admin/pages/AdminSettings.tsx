import { useState } from 'react';
import {
    Settings,
    Globe,
    Calendar,
    Mail,
    CreditCard,
    Palette,
    Search as SearchIcon,
    Bell,
    Database,
    Upload,
    Save,
    RefreshCw,
    Send,
    Shield,
    AlertTriangle,
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

// Tab configuration
const tabs = [
    { key: 'general', label: 'General', icon: Globe },
    { key: 'booking', label: 'Booking', icon: Calendar },
    { key: 'email', label: 'Email', icon: Mail },
    { key: 'payment', label: 'Payment', icon: CreditCard },
    { key: 'appearance', label: 'Appearance', icon: Palette },
    { key: 'seo', label: 'SEO', icon: SearchIcon },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'backup', label: 'Backup', icon: Database },
];

const AdminSettings = () => {
    const [activeTab, setActiveTab] = useState('general');
    const [isSaving, setIsSaving] = useState(false);

    // General settings state
    const [general, setGeneral] = useState({
        websiteName: 'StayinUBUD',
        tagline: 'Luxury Villas in Ubud, Bali',
        contactEmail: 'hello@stayinubud.com',
        contactPhone: '+62 361 123 4567',
        whatsapp: '+62 812 3456 7890',
        address: 'Jl. Monkey Forest, Ubud, Gianyar, Bali 80571',
        instagram: 'https://instagram.com/stayinubud',
        facebook: 'https://facebook.com/stayinubud',
        tripadvisor: '',
        youtube: '',
        timezone: 'Asia/Jakarta',
    });

    // Booking settings state
    const [booking, setBooking] = useState({
        minAdvanceBooking: 24,
        maxAdvanceBooking: 12,
        defaultCheckIn: '15:00',
        defaultCheckOut: '11:00',
        confirmationType: 'auto',
        defaultCleaningFee: 500000,
        serviceChargePercent: 10,
        tourismTaxPercent: 5,
        bufferDays: 1,
    });

    // Email settings state
    const [email, setEmail] = useState({
        smtpHost: 'smtp.gmail.com',
        smtpPort: '587',
        smtpUsername: '',
        smtpPassword: '',
        fromEmail: 'noreply@stayinubud.com',
        fromName: 'StayinUBUD',
    });

    // Payment settings state
    const [payment, setPayment] = useState({
        bankTransfer: true,
        creditCard: false,
        gopay: true,
        ovo: false,
        dana: false,
        bankName: 'Bank Central Asia (BCA)',
        bankAccount: '1234567890',
        bankHolder: 'PT StayinUBUD',
    });

    // Appearance settings state
    const [appearance, setAppearance] = useState({
        primaryColor: '#A1BC98',
        secondaryColor: '#778873',
        accentColor: '#D2DCB6',
        backgroundColor: '#F1F3E0',
        headingFont: 'Playfair Display',
        bodyFont: 'Inter',
    });

    // SEO settings state
    const [seo, setSeo] = useState({
        metaTitleTemplate: '%title% | StayinUBUD - Luxury Villas in Ubud',
        metaDescription: 'Experience authentic Balinese hospitality at our luxury villas in Ubud.',
        googleAnalytics: '',
        facebookPixel: '',
        googleSearchConsole: '',
        autoSitemap: true,
    });

    // Notification settings state
    const [notifications, setNotifications] = useState({
        emailNewBooking: true,
        emailCancellation: true,
        smsEnabled: false,
        smsPhone: '',
        pushEnabled: true,
        frequency: 'instant',
    });

    // Backup settings state
    const [backup, setBackup] = useState({
        lastBackup: '2024-12-10T08:00:00',
        autoBackup: 'daily',
        maintenanceMode: false,
        maintenanceMessage: 'We are currently performing scheduled maintenance. Please check back soon.',
    });

    const handleSave = async () => {
        setIsSaving(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsSaving(false);
        toast({ title: 'Settings saved', description: 'Your changes have been saved successfully.' });
    };

    const handleTestEmail = () => {
        toast({ title: 'Test email sent', description: 'Check your inbox for the test email.' });
    };

    const handleCreateBackup = () => {
        toast({ title: 'Backup started', description: 'Creating database backup...' });
    };

    const renderTabContent = () => {
        switch (activeTab) {
            case 'general':
                return (
                    <div className="space-y-6">
                        {/* Website Information */}
                        <div>
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Website Information</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Website Name</label>
                                    <input
                                        type="text"
                                        value={general.websiteName}
                                        onChange={(e) => setGeneral({ ...general, websiteName: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Tagline</label>
                                    <input
                                        type="text"
                                        value={general.tagline}
                                        onChange={(e) => setGeneral({ ...general, tagline: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Logo (Light)</label>
                                    <div className="border-2 border-dashed border-[#d4dbc8] rounded-lg p-4 text-center">
                                        <Upload size={20} className="mx-auto text-[#6b7c67] mb-2" />
                                        <span className="text-sm text-[#6b7c67]">Upload logo</span>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Favicon</label>
                                    <div className="border-2 border-dashed border-[#d4dbc8] rounded-lg p-4 text-center">
                                        <Upload size={20} className="mx-auto text-[#6b7c67] mb-2" />
                                        <span className="text-sm text-[#6b7c67]">Upload favicon</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Contact Information */}
                        <div className="pt-6 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Contact Information</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Email</label>
                                    <input
                                        type="email"
                                        value={general.contactEmail}
                                        onChange={(e) => setGeneral({ ...general, contactEmail: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Phone</label>
                                    <input
                                        type="tel"
                                        value={general.contactPhone}
                                        onChange={(e) => setGeneral({ ...general, contactPhone: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">WhatsApp</label>
                                    <input
                                        type="tel"
                                        value={general.whatsapp}
                                        onChange={(e) => setGeneral({ ...general, whatsapp: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Timezone</label>
                                    <select
                                        value={general.timezone}
                                        onChange={(e) => setGeneral({ ...general, timezone: e.target.value })}
                                        className="admin-input"
                                    >
                                        <option value="Asia/Jakarta">Asia/Jakarta (WIB)</option>
                                        <option value="Asia/Makassar">Asia/Makassar (WITA)</option>
                                        <option value="Asia/Jayapura">Asia/Jayapura (WIT)</option>
                                    </select>
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Address</label>
                                    <textarea
                                        value={general.address}
                                        onChange={(e) => setGeneral({ ...general, address: e.target.value })}
                                        className="admin-input"
                                        rows={2}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="pt-6 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Social Media Links</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Instagram</label>
                                    <input
                                        type="url"
                                        value={general.instagram}
                                        onChange={(e) => setGeneral({ ...general, instagram: e.target.value })}
                                        className="admin-input"
                                        placeholder="https://instagram.com/..."
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Facebook</label>
                                    <input
                                        type="url"
                                        value={general.facebook}
                                        onChange={(e) => setGeneral({ ...general, facebook: e.target.value })}
                                        className="admin-input"
                                        placeholder="https://facebook.com/..."
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'booking':
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Default Booking Rules</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Min. Advance Booking (hours)</label>
                                    <input
                                        type="number"
                                        value={booking.minAdvanceBooking}
                                        onChange={(e) => setBooking({ ...booking, minAdvanceBooking: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Max. Advance Booking (months)</label>
                                    <input
                                        type="number"
                                        value={booking.maxAdvanceBooking}
                                        onChange={(e) => setBooking({ ...booking, maxAdvanceBooking: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Default Check-in Time</label>
                                    <input
                                        type="time"
                                        value={booking.defaultCheckIn}
                                        onChange={(e) => setBooking({ ...booking, defaultCheckIn: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Default Check-out Time</label>
                                    <input
                                        type="time"
                                        value={booking.defaultCheckOut}
                                        onChange={(e) => setBooking({ ...booking, defaultCheckOut: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Confirmation Type</label>
                                    <select
                                        value={booking.confirmationType}
                                        onChange={(e) => setBooking({ ...booking, confirmationType: e.target.value })}
                                        className="admin-input"
                                    >
                                        <option value="auto">Auto-confirm</option>
                                        <option value="manual">Manual approval</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Buffer Days Between Bookings</label>
                                    <input
                                        type="number"
                                        value={booking.bufferDays}
                                        onChange={(e) => setBooking({ ...booking, bufferDays: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Pricing Defaults</h3>
                            <div className="grid gap-4 md:grid-cols-3">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Cleaning Fee (IDR)</label>
                                    <input
                                        type="number"
                                        value={booking.defaultCleaningFee}
                                        onChange={(e) => setBooking({ ...booking, defaultCleaningFee: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Service Charge (%)</label>
                                    <input
                                        type="number"
                                        value={booking.serviceChargePercent}
                                        onChange={(e) => setBooking({ ...booking, serviceChargePercent: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Tourism Tax (%)</label>
                                    <input
                                        type="number"
                                        value={booking.tourismTaxPercent}
                                        onChange={(e) => setBooking({ ...booking, tourismTaxPercent: Number(e.target.value) })}
                                        className="admin-input"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'email':
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-[#2d3a29] mb-4">SMTP Configuration</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">SMTP Host</label>
                                    <input
                                        type="text"
                                        value={email.smtpHost}
                                        onChange={(e) => setEmail({ ...email, smtpHost: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">SMTP Port</label>
                                    <input
                                        type="text"
                                        value={email.smtpPort}
                                        onChange={(e) => setEmail({ ...email, smtpPort: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Username</label>
                                    <input
                                        type="text"
                                        value={email.smtpUsername}
                                        onChange={(e) => setEmail({ ...email, smtpUsername: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Password</label>
                                    <input
                                        type="password"
                                        value={email.smtpPassword}
                                        onChange={(e) => setEmail({ ...email, smtpPassword: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">From Email</label>
                                    <input
                                        type="email"
                                        value={email.fromEmail}
                                        onChange={(e) => setEmail({ ...email, fromEmail: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">From Name</label>
                                    <input
                                        type="text"
                                        value={email.fromName}
                                        onChange={(e) => setEmail({ ...email, fromName: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                            </div>
                            <button onClick={handleTestEmail} className="admin-btn admin-btn-outline mt-4">
                                <Send size={16} />
                                Send Test Email
                            </button>
                        </div>

                        <div className="pt-6 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Email Templates</h3>
                            <div className="grid gap-3 md:grid-cols-2">
                                {['Booking Confirmation', 'Booking Cancellation', 'Payment Receipt', 'Password Reset'].map((template) => (
                                    <button key={template} className="p-4 text-left bg-[#F1F3E0] rounded-lg hover:bg-[#D2DCB6] transition-colors">
                                        <p className="font-medium text-[#2d3a29]">{template}</p>
                                        <p className="text-xs text-[#6b7c67]">Click to edit template</p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                );

            case 'payment':
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Payment Methods</h3>
                            <div className="space-y-3">
                                {[
                                    { key: 'bankTransfer', label: 'Bank Transfer' },
                                    { key: 'creditCard', label: 'Credit/Debit Card' },
                                    { key: 'gopay', label: 'GoPay' },
                                    { key: 'ovo', label: 'OVO' },
                                    { key: 'dana', label: 'DANA' },
                                ].map((method) => (
                                    <div key={method.key} className="flex items-center justify-between p-4 bg-[#F1F3E0] rounded-lg">
                                        <span className="font-medium">{method.label}</span>
                                        <button
                                            onClick={() => setPayment({ ...payment, [method.key]: !payment[method.key as keyof typeof payment] })}
                                            className={`relative w-12 h-6 rounded-full transition-colors ${payment[method.key as keyof typeof payment] ? 'bg-[#A1BC98]' : 'bg-gray-300'
                                                }`}
                                        >
                                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${payment[method.key as keyof typeof payment] ? 'translate-x-7' : 'translate-x-1'
                                                }`} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {payment.bankTransfer && (
                            <div className="pt-6 border-t border-[#d4dbc8]">
                                <h3 className="font-semibold text-[#2d3a29] mb-4">Bank Account Details</h3>
                                <div className="grid gap-4 md:grid-cols-3">
                                    <div>
                                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Bank Name</label>
                                        <input
                                            type="text"
                                            value={payment.bankName}
                                            onChange={(e) => setPayment({ ...payment, bankName: e.target.value })}
                                            className="admin-input"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Account Number</label>
                                        <input
                                            type="text"
                                            value={payment.bankAccount}
                                            onChange={(e) => setPayment({ ...payment, bankAccount: e.target.value })}
                                            className="admin-input"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Account Holder</label>
                                        <input
                                            type="text"
                                            value={payment.bankHolder}
                                            onChange={(e) => setPayment({ ...payment, bankHolder: e.target.value })}
                                            className="admin-input"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                );

            case 'appearance':
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Color Theme</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                {[
                                    { key: 'primaryColor', label: 'Primary Color' },
                                    { key: 'secondaryColor', label: 'Secondary Color' },
                                    { key: 'accentColor', label: 'Accent Color' },
                                    { key: 'backgroundColor', label: 'Background Color' },
                                ].map((color) => (
                                    <div key={color.key} className="flex items-center gap-4">
                                        <input
                                            type="color"
                                            value={appearance[color.key as keyof typeof appearance]}
                                            onChange={(e) => setAppearance({ ...appearance, [color.key]: e.target.value })}
                                            className="w-12 h-12 rounded-lg border border-[#d4dbc8] cursor-pointer"
                                        />
                                        <div>
                                            <p className="text-sm font-medium">{color.label}</p>
                                            <p className="text-xs text-[#6b7c67] font-mono">{appearance[color.key as keyof typeof appearance]}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="pt-6 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Typography</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Heading Font</label>
                                    <select
                                        value={appearance.headingFont}
                                        onChange={(e) => setAppearance({ ...appearance, headingFont: e.target.value })}
                                        className="admin-input"
                                    >
                                        <option>Playfair Display</option>
                                        <option>Cormorant Garamond</option>
                                        <option>Lora</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Body Font</label>
                                    <select
                                        value={appearance.bodyFont}
                                        onChange={(e) => setAppearance({ ...appearance, bodyFont: e.target.value })}
                                        className="admin-input"
                                    >
                                        <option>Inter</option>
                                        <option>Open Sans</option>
                                        <option>Roboto</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'seo':
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Global SEO</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Meta Title Template</label>
                                    <input
                                        type="text"
                                        value={seo.metaTitleTemplate}
                                        onChange={(e) => setSeo({ ...seo, metaTitleTemplate: e.target.value })}
                                        className="admin-input"
                                        placeholder="%title% | Site Name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Default Meta Description</label>
                                    <textarea
                                        value={seo.metaDescription}
                                        onChange={(e) => setSeo({ ...seo, metaDescription: e.target.value })}
                                        className="admin-input"
                                        rows={2}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Analytics & Tracking</h3>
                            <div className="grid gap-4 md:grid-cols-2">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Google Analytics ID</label>
                                    <input
                                        type="text"
                                        value={seo.googleAnalytics}
                                        onChange={(e) => setSeo({ ...seo, googleAnalytics: e.target.value })}
                                        className="admin-input"
                                        placeholder="G-XXXXXXXXXX"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Facebook Pixel ID</label>
                                    <input
                                        type="text"
                                        value={seo.facebookPixel}
                                        onChange={(e) => setSeo({ ...seo, facebookPixel: e.target.value })}
                                        className="admin-input"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Sitemap</h3>
                            <div className="flex items-center justify-between p-4 bg-[#F1F3E0] rounded-lg">
                                <div>
                                    <p className="font-medium">Auto-generate Sitemap</p>
                                    <p className="text-xs text-[#6b7c67]">Last generated: Dec 10, 2024</p>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button className="admin-btn admin-btn-outline text-sm">
                                        <RefreshCw size={14} />
                                        Generate Now
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );

            case 'notifications':
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Admin Notifications</h3>
                            <div className="space-y-3">
                                <label className="flex items-center justify-between p-4 bg-[#F1F3E0] rounded-lg cursor-pointer">
                                    <span>Email notifications for new bookings</span>
                                    <input
                                        type="checkbox"
                                        checked={notifications.emailNewBooking}
                                        onChange={(e) => setNotifications({ ...notifications, emailNewBooking: e.target.checked })}
                                        className="w-5 h-5 rounded border-[#d4dbc8] text-[#778873]"
                                    />
                                </label>
                                <label className="flex items-center justify-between p-4 bg-[#F1F3E0] rounded-lg cursor-pointer">
                                    <span>Email notifications for cancellations</span>
                                    <input
                                        type="checkbox"
                                        checked={notifications.emailCancellation}
                                        onChange={(e) => setNotifications({ ...notifications, emailCancellation: e.target.checked })}
                                        className="w-5 h-5 rounded border-[#d4dbc8] text-[#778873]"
                                    />
                                </label>
                                <label className="flex items-center justify-between p-4 bg-[#F1F3E0] rounded-lg cursor-pointer">
                                    <span>Push notifications</span>
                                    <input
                                        type="checkbox"
                                        checked={notifications.pushEnabled}
                                        onChange={(e) => setNotifications({ ...notifications, pushEnabled: e.target.checked })}
                                        className="w-5 h-5 rounded border-[#d4dbc8] text-[#778873]"
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Notification Frequency</h3>
                            <div className="flex gap-3">
                                {['instant', 'daily', 'weekly'].map((freq) => (
                                    <button
                                        key={freq}
                                        onClick={() => setNotifications({ ...notifications, frequency: freq })}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${notifications.frequency === freq
                                                ? 'bg-[#778873] text-white'
                                                : 'bg-[#F1F3E0] text-[#2d3a29] hover:bg-[#D2DCB6]'
                                            }`}
                                    >
                                        {freq.charAt(0).toUpperCase() + freq.slice(1)}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                );

            case 'backup':
                return (
                    <div className="space-y-6">
                        <div>
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Database Backup</h3>
                            <div className="p-4 bg-[#F1F3E0] rounded-lg flex items-center justify-between">
                                <div>
                                    <p className="font-medium">Last Backup</p>
                                    <p className="text-sm text-[#6b7c67]">December 10, 2024 at 08:00 AM</p>
                                </div>
                                <button onClick={handleCreateBackup} className="admin-btn admin-btn-primary">
                                    <Database size={16} />
                                    Create Backup Now
                                </button>
                            </div>
                            <div className="mt-4">
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Automatic Backup</label>
                                <select
                                    value={backup.autoBackup}
                                    onChange={(e) => setBackup({ ...backup, autoBackup: e.target.value })}
                                    className="admin-input w-48"
                                >
                                    <option value="daily">Daily</option>
                                    <option value="weekly">Weekly</option>
                                    <option value="monthly">Monthly</option>
                                </select>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4 flex items-center gap-2">
                                <AlertTriangle size={18} className="text-yellow-500" />
                                Maintenance Mode
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-[#F1F3E0] rounded-lg">
                                    <div>
                                        <p className="font-medium">Enable Maintenance Mode</p>
                                        <p className="text-xs text-[#6b7c67]">Website will be inaccessible to visitors</p>
                                    </div>
                                    <button
                                        onClick={() => setBackup({ ...backup, maintenanceMode: !backup.maintenanceMode })}
                                        className={`relative w-12 h-6 rounded-full transition-colors ${backup.maintenanceMode ? 'bg-red-400' : 'bg-gray-300'
                                            }`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${backup.maintenanceMode ? 'translate-x-7' : 'translate-x-1'
                                            }`} />
                                    </button>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Maintenance Message</label>
                                    <textarea
                                        value={backup.maintenanceMessage}
                                        onChange={(e) => setBackup({ ...backup, maintenanceMessage: e.target.value })}
                                        className="admin-input"
                                        rows={3}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-[#2d3a29]">System Settings</h1>
                    <p className="text-sm text-[#6b7c67]">Configure your website and system preferences</p>
                </div>
            </div>

            <div className="flex gap-6">
                {/* Tabs Sidebar */}
                <div className="w-56 shrink-0">
                    <div className="admin-card p-2 space-y-1">
                        {tabs.map((tab) => {
                            const Icon = tab.icon;
                            return (
                                <button
                                    key={tab.key}
                                    onClick={() => setActiveTab(tab.key)}
                                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.key
                                            ? 'bg-[#778873] text-white'
                                            : 'text-[#6b7c67] hover:bg-[#F1F3E0] hover:text-[#2d3a29]'
                                        }`}
                                >
                                    <Icon size={18} />
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                    <div className="admin-card p-6">
                        {renderTabContent()}

                        {/* Save Button */}
                        <div className="mt-8 pt-6 border-t border-[#d4dbc8] flex justify-end">
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className="admin-btn admin-btn-primary"
                            >
                                {isSaving ? (
                                    <>
                                        <RefreshCw size={16} className="animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save size={16} />
                                        Save Settings
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
