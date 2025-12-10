import { useState } from 'react';
import {
    Plus,
    Search,
    Edit2,
    Trash2,
    Key,
    Shield,
    ShieldCheck,
    ShieldAlert,
    Eye,
    X,
    Upload,
    Check,
    Clock,
    Monitor,
    Globe,
    Download,
    Filter,
} from 'lucide-react';
import { format } from 'date-fns';
import { toast } from '@/hooks/use-toast';

// Mock admin users data
const mockAdmins = [
    {
        id: '1',
        name: 'Admin StayinUBUD',
        email: 'admin@stayinubud.com',
        phone: '+62 812 3456 7890',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
        role: 'super_admin' as const,
        isActive: true,
        lastLogin: '2024-12-10T10:30:00',
        createdAt: '2024-01-01',
    },
    {
        id: '2',
        name: 'Sarah Manager',
        email: 'sarah@stayinubud.com',
        phone: '+62 811 2222 3333',
        avatar: '',
        role: 'manager' as const,
        isActive: true,
        lastLogin: '2024-12-09T14:20:00',
        createdAt: '2024-03-15',
    },
    {
        id: '3',
        name: 'John Editor',
        email: 'john@stayinubud.com',
        phone: '+62 812 4444 5555',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
        role: 'editor' as const,
        isActive: true,
        lastLogin: '2024-12-08T09:15:00',
        createdAt: '2024-06-01',
    },
    {
        id: '4',
        name: 'Lisa Viewer',
        email: 'lisa@stayinubud.com',
        phone: '',
        avatar: '',
        role: 'viewer' as const,
        isActive: false,
        lastLogin: '2024-11-20T16:45:00',
        createdAt: '2024-08-20',
    },
];

// Activity log mock data
const mockActivityLog = [
    { id: '1', admin: 'Admin StayinUBUD', action: 'Updated villa "Serenity Pool Villa"', timestamp: '2024-12-10T10:30:00', ip: '103.123.45.67', device: 'Chrome / Windows' },
    { id: '2', admin: 'Sarah Manager', action: 'Created new booking #SU-XYZ789', timestamp: '2024-12-10T09:15:00', ip: '103.123.45.68', device: 'Safari / macOS' },
    { id: '3', admin: 'John Editor', action: 'Published blog post "Top 10 Things to Do"', timestamp: '2024-12-09T16:20:00', ip: '103.123.45.69', device: 'Firefox / Linux' },
    { id: '4', admin: 'Admin StayinUBUD', action: 'Cancelled booking #SU-ABC123', timestamp: '2024-12-09T14:45:00', ip: '103.123.45.67', device: 'Chrome / Windows' },
];

type AdminUser = typeof mockAdmins[0];

// Role configuration
const roleConfig = {
    super_admin: { label: 'Super Admin', icon: ShieldCheck, className: 'bg-purple-100 text-purple-700', description: 'Full access to everything' },
    manager: { label: 'Manager', icon: ShieldAlert, className: 'bg-blue-100 text-blue-700', description: 'Manage villas, bookings, offers' },
    editor: { label: 'Editor', icon: Shield, className: 'bg-green-100 text-green-700', description: 'Manage blog posts and content' },
    viewer: { label: 'Viewer', icon: Eye, className: 'bg-gray-100 text-gray-700', description: 'Read-only access' },
};

// Permissions list
const permissionsList = [
    { key: 'manage_villas', label: 'Manage Villas (Add, Edit, Delete)' },
    { key: 'manage_bookings', label: 'Manage Bookings (View, Edit, Cancel)' },
    { key: 'manage_offers', label: 'Manage Offers (Create, Edit, Delete)' },
    { key: 'manage_blog', label: 'Manage Blog Posts (Create, Edit, Delete)' },
    { key: 'view_analytics', label: 'View Analytics' },
    { key: 'manage_settings', label: 'Manage Settings' },
    { key: 'manage_users', label: 'Manage Admin Users' },
];

// Avatar/Initials component
const UserAvatar = ({ user }: { user: AdminUser }) => {
    if (user.avatar) {
        return <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full object-cover" />;
    }
    const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
    return (
        <div className="w-10 h-10 rounded-full bg-[#A1BC98] text-white flex items-center justify-center font-semibold text-sm">
            {initials}
        </div>
    );
};

// Add/Edit User Modal
const UserModal = ({
    user,
    isOpen,
    onClose,
    onSave,
}: {
    user: AdminUser | null;
    isOpen: boolean;
    onClose: () => void;
    onSave: (data: any) => void;
}) => {
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        role: user?.role || 'viewer',
        isActive: user?.isActive ?? true,
        password: '',
        forcePasswordChange: true,
        sendInvitation: true,
        permissions: [] as string[],
        notes: '',
    });

    if (!isOpen) return null;

    const handleSave = () => {
        if (!formData.name || !formData.email) {
            toast({ title: 'Missing fields', description: 'Name and email are required', variant: 'destructive' });
            return;
        }
        onSave(formData);
        toast({ title: user ? 'Admin updated' : 'Admin created', description: 'Changes saved successfully.' });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
                <div className="p-6 border-b border-[#d4dbc8] flex items-center justify-between">
                    <h2 className="text-xl font-bold text-[#2d3a29]">
                        {user ? 'Edit Admin User' : 'Add New Admin'}
                    </h2>
                    <button onClick={onClose} className="p-2 hover:bg-[#F1F3E0] rounded-lg">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                    {/* Personal Information */}
                    <div>
                        <h3 className="font-semibold text-[#2d3a29] mb-4">Personal Information</h3>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-20 h-20 rounded-full bg-[#F1F3E0] flex items-center justify-center border-2 border-dashed border-[#d4dbc8]">
                                <Upload size={24} className="text-[#6b7c67]" />
                            </div>
                            <button className="admin-btn admin-btn-outline text-sm">Upload Photo</button>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Full Name *</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="admin-input"
                                    placeholder="Enter full name"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Email *</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="admin-input"
                                    placeholder="email@example.com"
                                />
                            </div>
                            <div className="col-span-2">
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Phone Number</label>
                                <input
                                    type="tel"
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="admin-input"
                                    placeholder="+62 812 3456 7890"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Access Control */}
                    <div className="pt-4 border-t border-[#d4dbc8]">
                        <h3 className="font-semibold text-[#2d3a29] mb-4">Access Control</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Role</label>
                                <select
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                                    className="admin-input"
                                >
                                    {Object.entries(roleConfig).map(([key, config]) => (
                                        <option key={key} value={key}>{config.label}</option>
                                    ))}
                                </select>
                                <p className="text-xs text-[#6b7c67] mt-1">
                                    {roleConfig[formData.role as keyof typeof roleConfig].description}
                                </p>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Status</label>
                                <div className="flex items-center gap-3 mt-3">
                                    <button
                                        onClick={() => setFormData({ ...formData, isActive: !formData.isActive })}
                                        className={`relative w-12 h-6 rounded-full transition-colors ${formData.isActive ? 'bg-[#A1BC98]' : 'bg-gray-300'
                                            }`}
                                    >
                                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${formData.isActive ? 'translate-x-7' : 'translate-x-1'
                                            }`} />
                                    </button>
                                    <span className="text-sm">{formData.isActive ? 'Active' : 'Inactive'}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Permissions (for Manager role) */}
                    {formData.role === 'manager' && (
                        <div className="pt-4 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Granular Permissions</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {permissionsList.map((perm) => (
                                    <label key={perm.key} className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={formData.permissions.includes(perm.key)}
                                            onChange={(e) => {
                                                if (e.target.checked) {
                                                    setFormData({ ...formData, permissions: [...formData.permissions, perm.key] });
                                                } else {
                                                    setFormData({ ...formData, permissions: formData.permissions.filter(p => p !== perm.key) });
                                                }
                                            }}
                                            className="w-4 h-4 rounded border-[#d4dbc8] text-[#778873]"
                                        />
                                        <span className="text-sm">{perm.label}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Security */}
                    {!user && (
                        <div className="pt-4 border-t border-[#d4dbc8]">
                            <h3 className="font-semibold text-[#2d3a29] mb-4">Security</h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Password</label>
                                    <input
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="admin-input"
                                        placeholder="Enter initial password"
                                    />
                                </div>
                                <div className="flex flex-col gap-2">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={formData.forcePasswordChange}
                                            onChange={(e) => setFormData({ ...formData, forcePasswordChange: e.target.checked })}
                                            className="w-4 h-4 rounded border-[#d4dbc8] text-[#778873]"
                                        />
                                        <span className="text-sm">Force password change on first login</span>
                                    </label>
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={formData.sendInvitation}
                                            onChange={(e) => setFormData({ ...formData, sendInvitation: e.target.checked })}
                                            className="w-4 h-4 rounded border-[#d4dbc8] text-[#778873]"
                                        />
                                        <span className="text-sm">Send invitation email</span>
                                    </label>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Notes */}
                    <div className="pt-4 border-t border-[#d4dbc8]">
                        <h3 className="font-semibold text-[#2d3a29] mb-4">Internal Notes</h3>
                        <textarea
                            value={formData.notes}
                            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                            className="admin-input"
                            rows={3}
                            placeholder="Notes about this admin user..."
                        />
                    </div>
                </div>

                <div className="p-6 border-t border-[#d4dbc8] flex justify-end gap-3">
                    <button onClick={onClose} className="admin-btn admin-btn-outline">Cancel</button>
                    <button onClick={handleSave} className="admin-btn admin-btn-primary">Save Admin User</button>
                </div>
            </div>
        </div>
    );
};

// Change Password Modal
const PasswordModal = ({
    user,
    isOpen,
    onClose,
}: {
    user: AdminUser | null;
    isOpen: boolean;
    onClose: () => void;
}) => {
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    if (!isOpen || !user) return null;

    const requirements = [
        { label: 'At least 8 characters', met: newPassword.length >= 8 },
        { label: 'Contains uppercase & lowercase', met: /[a-z]/.test(newPassword) && /[A-Z]/.test(newPassword) },
        { label: 'Contains numbers', met: /\d/.test(newPassword) },
        { label: 'Contains special characters', met: /[!@#$%^&*]/.test(newPassword) },
    ];

    const strength = requirements.filter(r => r.met).length;
    const strengthColors = ['bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-green-400'];

    const handleSave = () => {
        if (newPassword !== confirmPassword) {
            toast({ title: 'Passwords do not match', variant: 'destructive' });
            return;
        }
        if (strength < 4) {
            toast({ title: 'Password too weak', variant: 'destructive' });
            return;
        }
        toast({ title: 'Password changed', description: 'Password updated successfully.' });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-2xl w-full max-w-md">
                <div className="p-6 border-b border-[#d4dbc8] flex items-center justify-between">
                    <h2 className="text-xl font-bold text-[#2d3a29]">Change Password</h2>
                    <button onClick={onClose} className="p-2 hover:bg-[#F1F3E0] rounded-lg">
                        <X size={20} />
                    </button>
                </div>
                <div className="p-6 space-y-4">
                    <p className="text-sm text-[#6b7c67]">Changing password for: <strong>{user.name}</strong></p>
                    <div>
                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Current Password</label>
                        <input
                            type="password"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            className="admin-input"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">New Password</label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="admin-input"
                        />
                        {/* Strength meter */}
                        <div className="flex gap-1 mt-2">
                            {[0, 1, 2, 3].map((i) => (
                                <div
                                    key={i}
                                    className={`h-1 flex-1 rounded ${i < strength ? strengthColors[strength - 1] : 'bg-gray-200'}`}
                                />
                            ))}
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[#2d3a29] mb-2">Confirm Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="admin-input"
                        />
                    </div>
                    {/* Requirements checklist */}
                    <div className="bg-[#F1F3E0] rounded-lg p-3 space-y-1">
                        {requirements.map((req, i) => (
                            <div key={i} className={`flex items-center gap-2 text-sm ${req.met ? 'text-green-600' : 'text-[#6b7c67]'}`}>
                                {req.met ? <Check size={14} /> : <div className="w-3.5 h-3.5 border border-[#d4dbc8] rounded" />}
                                {req.label}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="p-6 border-t border-[#d4dbc8] flex justify-end gap-3">
                    <button onClick={onClose} className="admin-btn admin-btn-outline">Cancel</button>
                    <button onClick={handleSave} className="admin-btn admin-btn-primary">Change Password</button>
                </div>
            </div>
        </div>
    );
};

// Main Admin Users Page
const AdminUsers = () => {
    const [admins, setAdmins] = useState(mockAdmins);
    const [searchQuery, setSearchQuery] = useState('');
    const [userModalOpen, setUserModalOpen] = useState(false);
    const [passwordModalOpen, setPasswordModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<AdminUser | null>(null);
    const [showActivityLog, setShowActivityLog] = useState(false);

    const filteredAdmins = admins.filter((admin) =>
        admin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        admin.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleEdit = (admin: AdminUser) => {
        setSelectedUser(admin);
        setUserModalOpen(true);
    };

    const handleCreate = () => {
        setSelectedUser(null);
        setUserModalOpen(true);
    };

    const handleChangePassword = (admin: AdminUser) => {
        setSelectedUser(admin);
        setPasswordModalOpen(true);
    };

    const handleDelete = (admin: AdminUser) => {
        if (window.confirm(`Delete admin "${admin.name}"?`)) {
            setAdmins(admins.filter((a) => a.id !== admin.id));
            toast({ title: 'Admin deleted' });
        }
    };

    const handleToggleStatus = (admin: AdminUser) => {
        setAdmins(admins.map((a) =>
            a.id === admin.id ? { ...a, isActive: !a.isActive } : a
        ));
        toast({ title: admin.isActive ? 'Admin deactivated' : 'Admin activated' });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-[#2d3a29]">Admin Users Management</h1>
                    <p className="text-sm text-[#6b7c67]">Manage access and permissions</p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={() => setShowActivityLog(!showActivityLog)}
                        className="admin-btn admin-btn-outline"
                    >
                        <Clock size={16} />
                        Activity Log
                    </button>
                    <button onClick={handleCreate} className="admin-btn admin-btn-primary">
                        <Plus size={18} />
                        Add New Admin
                    </button>
                </div>
            </div>

            {/* Role Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(roleConfig).map(([key, config]) => {
                    const Icon = config.icon;
                    const count = admins.filter(a => a.role === key).length;
                    return (
                        <div key={key} className="admin-card p-4">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${config.className}`}>
                                    <Icon size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold text-[#2d3a29]">{config.label}</p>
                                    <p className="text-xs text-[#6b7c67]">{count} users</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Search */}
            <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6b7c67]" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name or email..."
                    className="admin-input pl-10"
                />
            </div>

            {/* Users Table or Activity Log */}
            {showActivityLog ? (
                <div className="admin-card">
                    <div className="p-4 border-b border-[#d4dbc8] flex items-center justify-between">
                        <h3 className="font-semibold text-[#2d3a29]">Activity Log</h3>
                        <button className="admin-btn admin-btn-outline text-sm">
                            <Download size={14} />
                            Export CSV
                        </button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Timestamp</th>
                                    <th>Admin</th>
                                    <th>Action</th>
                                    <th>IP Address</th>
                                    <th>Device</th>
                                </tr>
                            </thead>
                            <tbody>
                                {mockActivityLog.map((log) => (
                                    <tr key={log.id}>
                                        <td className="text-sm">{format(new Date(log.timestamp), 'MMM d, yyyy HH:mm')}</td>
                                        <td className="font-medium">{log.admin}</td>
                                        <td className="text-[#6b7c67]">{log.action}</td>
                                        <td className="font-mono text-sm">{log.ip}</td>
                                        <td className="text-sm text-[#6b7c67]">{log.device}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <div className="admin-card overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Last Login</th>
                                    <th>Status</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredAdmins.map((admin) => {
                                    const role = roleConfig[admin.role];
                                    const RoleIcon = role.icon;

                                    return (
                                        <tr key={admin.id}>
                                            <td><UserAvatar user={admin} /></td>
                                            <td className="font-medium">{admin.name}</td>
                                            <td className="text-[#6b7c67]">{admin.email}</td>
                                            <td>
                                                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${role.className}`}>
                                                    <RoleIcon size={12} />
                                                    {role.label}
                                                </span>
                                            </td>
                                            <td className="text-sm text-[#6b7c67]">
                                                {format(new Date(admin.lastLogin), 'MMM d, HH:mm')}
                                            </td>
                                            <td>
                                                <button
                                                    onClick={() => handleToggleStatus(admin)}
                                                    className={`relative w-10 h-5 rounded-full transition-colors ${admin.isActive ? 'bg-[#A1BC98]' : 'bg-gray-300'
                                                        }`}
                                                >
                                                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${admin.isActive ? 'translate-x-5' : 'translate-x-0.5'
                                                        }`} />
                                                </button>
                                            </td>
                                            <td>
                                                <div className="flex gap-1">
                                                    <button
                                                        onClick={() => handleEdit(admin)}
                                                        className="p-2 hover:bg-[#F1F3E0] rounded-lg text-[#778873]"
                                                    >
                                                        <Edit2 size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleChangePassword(admin)}
                                                        className="p-2 hover:bg-[#F1F3E0] rounded-lg text-[#778873]"
                                                    >
                                                        <Key size={16} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(admin)}
                                                        className="p-2 hover:bg-red-50 rounded-lg text-red-500"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modals */}
            <UserModal
                user={selectedUser}
                isOpen={userModalOpen}
                onClose={() => setUserModalOpen(false)}
                onSave={(data) => console.log('Save user:', data)}
            />
            <PasswordModal
                user={selectedUser}
                isOpen={passwordModalOpen}
                onClose={() => setPasswordModalOpen(false)}
            />
        </div>
    );
};

export default AdminUsers;
