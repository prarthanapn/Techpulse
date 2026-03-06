'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getCurrentUser, isAdmin } from '@/lib/firebase/authService';
import { getAllArticles, deleteArticle } from '@/lib/firebase/articleService';
import ConfirmDialog from '@/components/ConfirmDialog';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

// Icon Components
const EyeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);

const ThumbUpIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.646 7.23a2 2 0 01-1.789 1.106H7a2 2 0 01-2-2V7a6 6 0 0112-2z" />
  </svg>
);

const BarChartIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
  </svg>
);

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [isAdminUser, setIsAdminUser] = useState(false);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [articleToDelete, setArticleToDelete] = useState(null);
  const [actionError, setActionError] = useState('');
  const [sortBy, setSortBy] = useState('views'); // 'views' or 'likes'
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      router.push('/auth/login');
      return;
    }

    const adminStatus = await isAdmin(currentUser.uid);
    if (!adminStatus) {
      router.push('/');
      return;
    }

    setUser(currentUser);
    setIsAdminUser(true);
    loadArticles();
  };

  const loadArticles = async () => {
    try {
      setLoading(true);
      const data = await getAllArticles();
      setArticles(data);
    } catch (error) {
      console.error('Error loading articles:', error);
    } finally {
      setLoading(false);
    }
  };

  // Analytics calculations
  const getAnalytics = () => {
    const totalViews = articles.reduce((sum, a) => sum + (a.views || 0), 0);
    const totalLikes = articles.reduce((sum, a) => sum + (a.likes || 0), 0);
    const totalComments = articles.reduce((sum, a) => sum + (a.comments || 0), 0);
    
    const categoryStats = articles.reduce((acc, article) => {
      const cat = article.category || 'Uncategorized';
      if (!acc[cat]) {
        acc[cat] = { views: 0, likes: 0, articles: 0 };
      }
      acc[cat].views += article.views || 0;
      acc[cat].likes += article.likes || 0;
      acc[cat].articles += 1;
      return acc;
    }, {});

    const topArticles = [...articles].sort((a, b) => 
      (b[sortBy] || 0) - (a[sortBy] || 0)
    ).slice(0, 5);

    // Chart data preparation
    const categoryChartData = Object.entries(categoryStats).map(([name, stats]) => ({
      name,
      views: stats.views,
      likes: stats.likes,
      articles: stats.articles,
    })).sort((a, b) => b.views - a.views);

    const topArticlesChartData = topArticles.map(article => ({
      name: article.title.length > 20 ? article.title.substring(0, 20) + '...' : article.title,
      views: article.views || 0,
      likes: article.likes || 0,
    }));

    return { totalViews, totalLikes, totalComments, categoryStats, topArticles, categoryChartData, topArticlesChartData };
  };

  const COLORS = ['#00d4aa', '#06b6d4', '#0ea5e9', '#3b82f6', '#8b5cf6', '#d946ef', '#ec4899'];

  const analytics = getAnalytics();

  const handleDelete = async (id, title) => {
    setActionError('');
    setDeleting(id);
    try {
      await deleteArticle(id);
      setArticles(articles.filter(a => a.id !== id));
      setArticleToDelete(null);
    } catch (error) {
      console.error('Error deleting article:', error);
      setActionError('Failed to delete article. Please try again.');
    } finally {
      setDeleting(null);
    }
  };

  if (!isAdminUser || loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="animate-pulse space-y-6">
          <div className="h-10 bg-secondary rounded w-1/4" />
          <div className="space-y-3">
            <div className="h-16 bg-secondary rounded" />
            <div className="h-16 bg-secondary rounded" />
            <div className="h-16 bg-secondary rounded" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage articles and content</p>
        </div>
        <Link
          href="/dashboard/new"
          className="px-4 py-2 rounded-full font-medium neon-button flex items-center gap-2 w-full sm:w-auto justify-center"
        >
          <span className="material-symbols-outlined">Add New Article</span>
        </Link>
      </div>
      {actionError && (
        <div className="mb-6 rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {actionError}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-card to-card/50 border border-border/20 rounded-lg p-6 hover:border-border transition-colors">
          <div className="flex items-center justify-between mb-2">
            <p className="text-muted-foreground text-sm font-medium">Total Articles</p>
            <BarChartIcon />
          </div>
          <p className="text-4xl font-bold text-foreground">{articles.length}</p>
          <p className="text-xs text-muted-foreground mt-2">Published articles</p>
        </div>

        <div className="bg-gradient-to-br from-card to-card/50 border border-border/20 rounded-lg p-6 hover:border-border transition-colors">
          <div className="flex items-center justify-between mb-2">
            <p className="text-muted-foreground text-sm font-medium">Total Views</p>
            <EyeIcon />
          </div>
          <p className="text-4xl font-bold text-foreground">{analytics.totalViews.toLocaleString()}</p>
          <p className="text-xs text-muted-foreground mt-2">Across all articles</p>
        </div>

        <div className="bg-gradient-to-br from-card to-card/50 border border-border/20 rounded-lg p-6 hover:border-border transition-colors">
          <div className="flex items-center justify-between mb-2">
            <p className="text-muted-foreground text-sm font-medium">Total Likes</p>
            <ThumbUpIcon />
          </div>
          <p className="text-4xl font-bold text-primary">{analytics.totalLikes}</p>
          <p className="text-xs text-muted-foreground mt-2">User engagement</p>
        </div>

        <div className="bg-gradient-to-br from-card to-card/50 border border-border/20 rounded-lg p-6 hover:border-border transition-colors">
          <div className="flex items-center justify-between mb-2">
            <p className="text-muted-foreground text-sm font-medium">Avg Views/Article</p>
            <BarChartIcon />
          </div>
          <p className="text-4xl font-bold text-foreground">
            {articles.length > 0 ? Math.round(analytics.totalViews / articles.length) : 0}
          </p>
          <p className="text-xs text-muted-foreground mt-2">Performance metric</p>
        </div>
      </div>

      {/* Category Views & Likes Bar Chart */}
      <div className="bg-card border border-border/20 rounded-lg p-6 mb-8">
        <h2 className="text-lg font-semibold text-foreground mb-6">Category Performance Analysis</h2>
        {analytics.categoryChartData.length === 0 ? (
          <p className="text-muted-foreground text-center py-12">No data available</p>
        ) : (
          <ResponsiveContainer width="100%" height={350}>
            <BarChart data={analytics.categoryChartData} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
              <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(30, 30, 30, 0.9)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }}
                labelStyle={{ color: '#fff' }}
              />
              <Legend />
              <Bar dataKey="views" fill="#00d4aa" radius={[8, 8, 0, 0]} />
              <Bar dataKey="likes" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Top Articles Bar Chart */}
        <div className="lg:col-span-2 bg-card border border-border/20 rounded-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-foreground">Top Articles Performance</h2>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-secondary border border-border rounded px-3 py-1 text-sm text-foreground"
            >
              <option value="views">By Views</option>
              <option value="likes">By Likes</option>
            </select>
          </div>
          {analytics.topArticlesChartData.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">No articles yet</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={analytics.topArticlesChartData} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.5)" 
                  angle={-45}
                  textAnchor="end"
                  height={100}
                  tick={{ fontSize: 12 }}
                />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(30, 30, 30, 0.9)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Legend />
                <Bar dataKey="views" fill="#00d4aa" radius={[8, 8, 0, 0]} />
                <Bar dataKey="likes" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          )}
          <p className="text-xs text-muted-foreground mt-4 text-center">
            Showing {sortBy === 'views' ? 'views' : 'likes'} distribution across your top articles
          </p>
        </div>

        {/* Category Distribution Pie Chart */}
        <div className="bg-card border border-border/20 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-foreground mb-6">Category Distribution</h2>
          {analytics.categoryChartData.length === 0 ? (
            <p className="text-muted-foreground text-center py-12">No data available</p>
          ) : (
            <>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={analytics.categoryChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, articles }) => `${name} (${articles})`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="articles"
                  >
                    {analytics.categoryChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value, name) => {
                      if (name === 'articles') return `${value} articles`;
                      return value;
                    }}
                    contentStyle={{ backgroundColor: 'rgba(30, 30, 30, 0.9)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px' }}
                    labelStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                {analytics.categoryChartData.map((cat, idx) => (
                  <div key={cat.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                    <span className="text-muted-foreground">{cat.name}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Articles Table */}
      <div className="bg-card border border-border/20 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary">
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Title
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                  Category
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                  Views
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                  Likes
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-foreground">
                  Comments
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {articles.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-muted-foreground">
                    No articles yet.{' '}
                    <Link href="/dashboard/new" className="text-primary hover:underline font-medium">
                      Create one now
                    </Link>
                  </td>
                </tr>
              ) : (
                articles.map((article) => (
                  <tr key={article.id} className="border-b border-border hover:bg-secondary transition-colors">
                    <td className="px-6 py-4 text-sm font-medium text-foreground">
                      <Link
                        href={`/article/${article.slug}`}
                        className="text-primary hover:underline line-clamp-2"
                      >
                        {article.title}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {article.category}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground text-center">
                      {article.views || 0}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground text-center">
                      {article.likes || 0}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground text-center">
                      {article.comments || 0}
                    </td>
                    <td className="px-6 py-4 text-right text-sm">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/dashboard/${article.id}/edit`}
                          className="p-2 hover:bg-secondary rounded transition-colors"
                          title="Edit"
                        >
                          <span className="material-symbols-outlined">edit</span>
                        </Link>
                        <button
                          onClick={() => setArticleToDelete({ id: article.id, title: article.title })}
                          disabled={deleting === article.id}
                          className="p-2 hover:bg-destructive/10 text-destructive rounded transition-colors disabled:opacity-50"
                          title="Delete"
                        >
                          <span className="material-symbols-outlined">delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(articleToDelete)}
        title="Delete article?"
        description={articleToDelete ? `Delete "${articleToDelete.title}"? This action cannot be undone.` : 'Delete this article?'}
        confirmLabel="Delete"
        onConfirm={() => articleToDelete && handleDelete(articleToDelete.id, articleToDelete.title)}
        onCancel={() => setArticleToDelete(null)}
        loading={Boolean(articleToDelete) && deleting === articleToDelete.id}
      />
    </div>
  );
}
