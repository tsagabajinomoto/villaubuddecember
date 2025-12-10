import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    ArrowLeft,
    Save,
    Eye,
    Upload,
    X,
    Bold,
    Italic,
    Underline,
    List,
    ListOrdered,
    Link as LinkIcon,
    Image,
    Quote,
    Code,
    AlignLeft,
    AlignCenter,
    AlignRight,
    Heading1,
    Heading2,
    Heading3,
    Calendar,
    Globe,
    Lock,
    Trash2,
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';

// Categories
const categories = [
    'Travel Tips',
    'Ubud Guide',
    'Villa Features',
    'Balinese Culture',
    'Guest Stories',
];

const AdminBlogEditor = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEditing = Boolean(id);

    // Form state
    const [title, setTitle] = useState('');
    const [slug, setSlug] = useState('');
    const [content, setContent] = useState('');
    const [excerpt, setExcerpt] = useState('');
    const [featuredImage, setFeaturedImage] = useState('');
    const [featuredImageAlt, setFeaturedImageAlt] = useState('');
    const [category, setCategory] = useState('');
    const [tags, setTags] = useState<string[]>([]);
    const [tagInput, setTagInput] = useState('');
    const [status, setStatus] = useState<'draft' | 'published' | 'scheduled'>('draft');
    const [publishDate, setPublishDate] = useState('');
    const [metaTitle, setMetaTitle] = useState('');
    const [metaDescription, setMetaDescription] = useState('');
    const [visibility, setVisibility] = useState<'public' | 'password' | 'private'>('public');
    const [isSaving, setIsSaving] = useState(false);
    const [lastSaved, setLastSaved] = useState<Date | null>(null);

    // Auto-generate slug from title
    useEffect(() => {
        if (!isEditing && title) {
            setSlug(
                title
                    .toLowerCase()
                    .replace(/[^a-z0-9]+/g, '-')
                    .replace(/(^-|-$)/g, '')
            );
        }
    }, [title, isEditing]);

    // Word count
    const wordCount = content.split(/\s+/).filter(Boolean).length;

    // Handle tag input
    const handleTagKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && tagInput.trim()) {
            e.preventDefault();
            if (!tags.includes(tagInput.trim())) {
                setTags([...tags, tagInput.trim()]);
            }
            setTagInput('');
        }
    };

    const removeTag = (tag: string) => {
        setTags(tags.filter((t) => t !== tag));
    };

    // Save handlers
    const handleSave = async (newStatus?: 'draft' | 'published') => {
        if (!title.trim()) {
            toast({ title: 'Title required', variant: 'destructive' });
            return;
        }

        setIsSaving(true);
        await new Promise((resolve) => setTimeout(resolve, 1000));

        if (newStatus) {
            setStatus(newStatus);
        }

        setLastSaved(new Date());
        setIsSaving(false);

        toast({
            title: newStatus === 'published' ? 'Post published!' : 'Draft saved',
            description: newStatus === 'published'
                ? 'Your post is now live.'
                : 'Your changes have been saved.',
        });

        if (newStatus === 'published') {
            navigate('/admin/blog');
        }
    };

    const handlePreview = () => {
        toast({ title: 'Preview', description: 'Opening preview in new tab...' });
    };

    // Toolbar button component
    const ToolbarButton = ({
        icon: Icon,
        label,
        onClick,
    }: {
        icon: React.ElementType;
        label: string;
        onClick?: () => void;
    }) => (
        <button
            type="button"
            onClick={onClick}
            title={label}
            className="p-2 hover:bg-[#F1F3E0] rounded transition-colors text-[#6b7c67] hover:text-[#2d3a29]"
        >
            <Icon size={18} />
        </button>
    );

    return (
        <div className="min-h-screen -m-6 bg-[#F1F3E0]">
            {/* Header */}
            <div className="bg-white border-b border-[#d4dbc8] sticky top-0 z-20">
                <div className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                        <Link
                            to="/admin/blog"
                            className="p-2 hover:bg-[#F1F3E0] rounded-lg transition-colors"
                        >
                            <ArrowLeft size={20} className="text-[#778873]" />
                        </Link>
                        <div>
                            <h1 className="font-semibold text-[#2d3a29]">
                                {isEditing ? 'Edit Post' : 'Create New Post'}
                            </h1>
                            {lastSaved && (
                                <p className="text-xs text-[#6b7c67]">
                                    Last saved: {lastSaved.toLocaleTimeString()}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <button onClick={handlePreview} className="admin-btn admin-btn-outline">
                            <Eye size={16} />
                            Preview
                        </button>
                        <button
                            onClick={() => handleSave('draft')}
                            disabled={isSaving}
                            className="admin-btn admin-btn-outline"
                        >
                            {isSaving ? 'Saving...' : 'Save Draft'}
                        </button>
                        <button
                            onClick={() => handleSave('published')}
                            disabled={isSaving}
                            className="admin-btn admin-btn-primary"
                        >
                            <Save size={16} />
                            Publish
                        </button>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex gap-6 p-6">
                {/* Left: Editor */}
                <div className="flex-1 space-y-4">
                    {/* Title */}
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Post title..."
                        className="w-full text-3xl font-bold bg-transparent border-0 focus:outline-none focus:ring-0 text-[#2d3a29] placeholder-[#d4dbc8]"
                    />

                    {/* Permalink */}
                    <div className="flex items-center gap-2 text-sm text-[#6b7c67]">
                        <span>Permalink:</span>
                        <span className="text-[#778873]">https://stayinubud.com/blog/</span>
                        <input
                            type="text"
                            value={slug}
                            onChange={(e) => setSlug(e.target.value)}
                            className="bg-white px-2 py-1 rounded border border-[#d4dbc8] text-sm focus:outline-none focus:border-[#A1BC98]"
                        />
                    </div>

                    {/* Editor Toolbar */}
                    <div className="bg-white rounded-xl border border-[#d4dbc8] overflow-hidden">
                        <div className="flex flex-wrap items-center gap-1 p-2 border-b border-[#d4dbc8]">
                            <ToolbarButton icon={Bold} label="Bold" />
                            <ToolbarButton icon={Italic} label="Italic" />
                            <ToolbarButton icon={Underline} label="Underline" />
                            <div className="w-px h-6 bg-[#d4dbc8] mx-1" />
                            <ToolbarButton icon={Heading1} label="Heading 1" />
                            <ToolbarButton icon={Heading2} label="Heading 2" />
                            <ToolbarButton icon={Heading3} label="Heading 3" />
                            <div className="w-px h-6 bg-[#d4dbc8] mx-1" />
                            <ToolbarButton icon={List} label="Bullet List" />
                            <ToolbarButton icon={ListOrdered} label="Numbered List" />
                            <div className="w-px h-6 bg-[#d4dbc8] mx-1" />
                            <ToolbarButton icon={LinkIcon} label="Insert Link" />
                            <ToolbarButton icon={Image} label="Insert Image" />
                            <ToolbarButton icon={Quote} label="Blockquote" />
                            <ToolbarButton icon={Code} label="Code Block" />
                            <div className="w-px h-6 bg-[#d4dbc8] mx-1" />
                            <ToolbarButton icon={AlignLeft} label="Align Left" />
                            <ToolbarButton icon={AlignCenter} label="Align Center" />
                            <ToolbarButton icon={AlignRight} label="Align Right" />
                        </div>

                        {/* Content Area */}
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Write your post content here..."
                            className="w-full min-h-[500px] p-4 resize-none border-0 focus:outline-none focus:ring-0"
                            style={{ fontFamily: 'Georgia, serif', lineHeight: 1.8 }}
                        />

                        {/* Word count */}
                        <div className="px-4 py-2 border-t border-[#d4dbc8] text-sm text-[#6b7c67]">
                            {wordCount} words
                        </div>
                    </div>
                </div>

                {/* Right: Sidebar */}
                <div className="w-80 space-y-4">
                    {/* Publish Settings */}
                    <div className="admin-card p-4">
                        <h3 className="font-semibold text-[#2d3a29] mb-4">Publish Settings</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Status</label>
                                <select
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value as any)}
                                    className="admin-input"
                                >
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                    <option value="scheduled">Scheduled</option>
                                </select>
                            </div>
                            {status === 'scheduled' && (
                                <div>
                                    <label className="block text-sm font-medium text-[#2d3a29] mb-2">Publish Date</label>
                                    <input
                                        type="datetime-local"
                                        value={publishDate}
                                        onChange={(e) => setPublishDate(e.target.value)}
                                        className="admin-input"
                                    />
                                </div>
                            )}
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Visibility</label>
                                <div className="space-y-2">
                                    {[
                                        { value: 'public', label: 'Public', icon: Globe },
                                        { value: 'password', label: 'Password Protected', icon: Lock },
                                        { value: 'private', label: 'Private', icon: Lock },
                                    ].map((option) => (
                                        <label
                                            key={option.value}
                                            className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${visibility === option.value ? 'bg-[#A1BC98]/20' : 'hover:bg-[#F1F3E0]'
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name="visibility"
                                                value={option.value}
                                                checked={visibility === option.value}
                                                onChange={(e) => setVisibility(e.target.value as any)}
                                                className="hidden"
                                            />
                                            <option.icon size={16} className="text-[#778873]" />
                                            <span className="text-sm">{option.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Featured Image */}
                    <div className="admin-card p-4">
                        <h3 className="font-semibold text-[#2d3a29] mb-4">Featured Image</h3>
                        {featuredImage ? (
                            <div className="relative">
                                <img
                                    src={featuredImage}
                                    alt={featuredImageAlt || 'Featured'}
                                    className="w-full h-40 object-cover rounded-lg"
                                />
                                <button
                                    onClick={() => setFeaturedImage('')}
                                    className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full"
                                >
                                    <X size={14} />
                                </button>
                                <input
                                    type="text"
                                    value={featuredImageAlt}
                                    onChange={(e) => setFeaturedImageAlt(e.target.value)}
                                    placeholder="Alt text..."
                                    className="admin-input mt-2 text-sm"
                                />
                            </div>
                        ) : (
                            <div className="border-2 border-dashed border-[#d4dbc8] rounded-lg p-6 text-center">
                                <Upload size={24} className="mx-auto text-[#6b7c67] mb-2" />
                                <p className="text-sm text-[#6b7c67]">Click or drag to upload</p>
                                <input
                                    type="text"
                                    placeholder="Or paste image URL..."
                                    className="admin-input mt-3 text-sm"
                                    onChange={(e) => setFeaturedImage(e.target.value)}
                                />
                            </div>
                        )}
                    </div>

                    {/* Categories & Tags */}
                    <div className="admin-card p-4">
                        <h3 className="font-semibold text-[#2d3a29] mb-4">Categories & Tags</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Category</label>
                                <select
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="admin-input"
                                >
                                    <option value="">Select category...</option>
                                    {categories.map((cat) => (
                                        <option key={cat} value={cat}>{cat}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">Tags</label>
                                <input
                                    type="text"
                                    value={tagInput}
                                    onChange={(e) => setTagInput(e.target.value)}
                                    onKeyDown={handleTagKeyDown}
                                    placeholder="Press Enter to add..."
                                    className="admin-input"
                                />
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="inline-flex items-center gap-1 px-2 py-1 bg-[#F1F3E0] rounded text-sm"
                                        >
                                            {tag}
                                            <button onClick={() => removeTag(tag)} className="text-[#6b7c67] hover:text-red-500">
                                                <X size={12} />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SEO Settings */}
                    <div className="admin-card p-4">
                        <h3 className="font-semibold text-[#2d3a29] mb-4">SEO Settings</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">
                                    Meta Title <span className="text-[#6b7c67]">({metaTitle.length}/60)</span>
                                </label>
                                <input
                                    type="text"
                                    value={metaTitle}
                                    onChange={(e) => setMetaTitle(e.target.value.slice(0, 60))}
                                    className="admin-input"
                                    placeholder="SEO title..."
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-[#2d3a29] mb-2">
                                    Meta Description <span className="text-[#6b7c67]">({metaDescription.length}/160)</span>
                                </label>
                                <textarea
                                    value={metaDescription}
                                    onChange={(e) => setMetaDescription(e.target.value.slice(0, 160))}
                                    className="admin-input"
                                    rows={3}
                                    placeholder="SEO description..."
                                />
                            </div>
                            {/* SEO Preview */}
                            <div className="p-3 bg-[#F1F3E0] rounded-lg">
                                <p className="text-xs text-[#6b7c67] mb-1">Google Preview</p>
                                <p className="text-blue-600 text-sm font-medium truncate">
                                    {metaTitle || title || 'Post Title'}
                                </p>
                                <p className="text-green-700 text-xs truncate">
                                    https://stayinubud.com/blog/{slug || 'post-url'}
                                </p>
                                <p className="text-gray-600 text-xs line-clamp-2">
                                    {metaDescription || excerpt || 'Post description will appear here...'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Excerpt */}
                    <div className="admin-card p-4">
                        <h3 className="font-semibold text-[#2d3a29] mb-4">Excerpt</h3>
                        <textarea
                            value={excerpt}
                            onChange={(e) => setExcerpt(e.target.value)}
                            className="admin-input"
                            rows={3}
                            placeholder="Brief summary of the post..."
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminBlogEditor;
