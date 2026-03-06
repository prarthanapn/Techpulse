'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { getArticleById, updateArticle } from '@/lib/firebase/articleService';
import { uploadArticleImage } from '@/lib/firebase/uploadService';
import RichTextEditor from '@/components/RichTextEditor';

const CATEGORIES = ['AI', 'Startups', 'Gadgets', 'Development', 'Cybersecurity', 'Other'];
const OTHER_CATEGORY_VALUE = 'Other';

export default function EditArticlePage({ params }) {
  const resolvedParams = use(params);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    coverImage: '',
    category: 'AI',
    author: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [customCategory, setCustomCategory] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    loadArticle();
  }, [resolvedParams.id]);

  const loadArticle = async () => {
    try {
      setLoading(true);
      const article = await getArticleById(resolvedParams.id);
      if (article) {
        const articleCategory = article.category || 'AI';
        const isKnownCategory = CATEGORIES.includes(articleCategory) && articleCategory !== OTHER_CATEGORY_VALUE;
        setFormData({
          title: article.title || '',
          excerpt: article.excerpt || '',
          content: article.content || '',
          coverImage: article.coverImage || '',
          category: isKnownCategory ? articleCategory : OTHER_CATEGORY_VALUE,
          author: article.author || ''
        });
        setCustomCategory(isKnownCategory ? '' : articleCategory);
      } else {
        setError('Article not found');
      }
    } catch (err) {
      console.error('Error loading article:', err);
      setError('Failed to load article');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.excerpt || !formData.content) {
      setError('Please fill in all required fields');
      return;
    }

    const resolvedCategory =
      formData.category === OTHER_CATEGORY_VALUE ? customCategory.trim() : formData.category;
    if (!resolvedCategory) {
      setError('Please select or enter a category');
      return;
    }

    setSaving(true);
    try {
      await updateArticle(resolvedParams.id, {
        ...formData,
        category: resolvedCategory
      });
      router.push('/dashboard');
    } catch (err) {
      console.error('Error updating article:', err);
      setError('Failed to update article. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCoverUpload = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    setError('');
    setUploadingCover(true);
    try {
      const uploadedUrl = await uploadArticleImage(file, 'cover');
      setFormData((prev) => ({ ...prev, coverImage: uploadedUrl }));
    } catch (err) {
      console.error('Cover upload error:', err);
      setError(err?.message || 'Failed to upload cover image');
    } finally {
      setUploadingCover(false);
    }
  };

  const handleInlineImageUpload = async (file) => {
    return await uploadArticleImage(file, 'inline');
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-10 bg-secondary rounded w-1/4" />
          <div className="space-y-4">
            <div className="h-10 bg-secondary rounded" />
            <div className="h-10 bg-secondary rounded" />
            <div className="h-40 bg-secondary rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <span className="section-label">Edit Console</span>
        <h1 className="text-3xl font-bold text-foreground mb-2">Edit Article</h1>
        <p className="text-muted-foreground">Update your article details</p>
      </div>

      <div className="bg-card/80 border border-border/60 rounded-2xl p-6 sm:p-8 card-glow">
        {error && (
          <div className="mb-6 p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Title *
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter article title"
              className="w-full px-4 py-2 rounded-xl input-glow"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-xl input-glow"
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
            {formData.category === OTHER_CATEGORY_VALUE && (
              <input
                type="text"
                value={customCategory}
                onChange={(e) => setCustomCategory(e.target.value)}
                placeholder="Enter custom category"
                className="mt-3 w-full px-4 py-2 rounded-xl input-glow"
              />
            )}
          </div>

          {/* Author */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Author
            </label>
            <input
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full px-4 py-2 rounded-xl input-glow"
            />
          </div>

          {/* Excerpt */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Excerpt *
            </label>
            <textarea
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="Brief summary of the article"
              rows={3}
              className="w-full px-4 py-2 rounded-xl input-glow resize-none"
            />
          </div>

          {/* Cover Image */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Cover Image
            </label>
            <div className="mb-3 flex items-center gap-3">
              <label className="px-4 py-2 rounded-full font-medium neon-outline hover-lift cursor-pointer">
                {uploadingCover ? 'Uploading...' : 'Upload Image'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverUpload}
                  disabled={uploadingCover}
                  className="hidden"
                />
              </label>
              <span className="text-xs text-muted-foreground">or paste URL below</span>
            </div>
            <input
              type="url"
              name="coverImage"
              value={formData.coverImage}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-2 rounded-xl input-glow"
            />
            {formData.coverImage && (
              <img
                src={formData.coverImage}
                alt="Cover preview"
                className="mt-3 w-full max-h-72 object-cover rounded-xl border border-border/40"
              />
            )}
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">
              Content * (Rich Text Editor)
            </label>
            <RichTextEditor
              value={formData.content}
              onChange={(content) => setFormData(prev => ({ ...prev, content }))}
              onUploadImage={handleInlineImageUpload}
              placeholder="Write your article content here. Use formatting buttons for bold, headings, bullet points, and more..."
            />
            <p className="text-xs text-muted-foreground mt-2">
              💡 Tip: Use the formatting toolbar above to add headings, bullet points, bold text, and quotes to make your article more readable.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2 rounded-full font-semibold neon-button disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
            <button
              type="button"
              onClick={() => router.back()}
              className="px-6 py-2 rounded-full font-semibold neon-outline hover-lift"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
