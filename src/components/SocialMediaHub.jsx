import React, { useState } from 'react';

const SocialMediaHub = ({ user }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [selectedPlatforms, setSelectedPlatforms] = useState([]);
    const [postContent, setPostContent] = useState('');
    const [contentType, setContentType] = useState('listing');
    const [aiTone, setAiTone] = useState('professional');
    const [isGenerating, setIsGenerating] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    // Mock Data
    const recentPosts = [
        { id: 1, platform: 'instagram', content: 'Just listed! Stunning 4-bed in Ponsonby. #RealEstate #NZ', date: '2 hours ago', likes: 124, comments: 12 },
        { id: 2, platform: 'linkedin', content: 'Market update: Interest rates are stabilizing. Here is what it means for you.', date: '1 day ago', likes: 45, comments: 8 },
        { id: 3, platform: 'facebook', content: 'Open Home this Sunday at 123 Queen St. See you there!', date: '2 days ago', likes: 32, comments: 4 },
    ];

    const reviews = [
        { id: 1, client: 'Sarah Jenkins', rating: 5, text: 'Best agent we have ever worked with! Professional and dedicated.', source: 'RateMyAgent' },
        { id: 2, client: 'Mike Ross', rating: 5, text: 'Sold our house in record time. Highly recommended!', source: 'RateMyAgent' },
    ];

    const platforms = [
        { id: 'facebook', name: 'Facebook', icon: '📘' },
        { id: 'instagram', name: 'Instagram', icon: '📸' },
        { id: 'linkedin', name: 'LinkedIn', icon: '💼' },
        { id: 'tiktok', name: 'TikTok', icon: '🎵' },
        { id: 'youtube', name: 'YouTube', icon: '▶️' },
    ];

    const handleGenerateAI = () => {
        setIsGenerating(true);
        setTimeout(() => {
            let generatedText = "";
            if (contentType === 'listing') {
                generatedText = `🏡 JUST LISTED! \n\nCheck out this amazing opportunity! \n\n✨ Key Features:\n- Spacious living areas\n- Modern kitchen\n- Great location\n\n📞 Contact ${user?.name || 'me'} today for a private viewing! #RealEstate #NewListing`;
            } else if (contentType === 'story') {
                generatedText = `Behind the scenes at today's open home! 🙌 Love meeting so many new faces. The market is buzzing! 🐝 #AgentLife #OpenHome`;
            } else if (contentType === 'branding') {
                generatedText = `Thinking of selling? 🤔 Now is the perfect time. With years of experience in the local market, I can help you get the best price. Let's chat! ☕️ #ExpertAdvice #RealEstateAgent`;
            }

            if (aiTone === 'fun') {
                generatedText += " \n\nDon't miss out! 🤩🔥";
            } else if (aiTone === 'professional') {
                generatedText += " \n\nProfessional service you can trust.";
            }

            setPostContent(generatedText);
            setIsGenerating(false);
        }, 1500);
    };

    const handlePost = () => {
        setShowSuccess(true);
        setTimeout(() => {
            setShowSuccess(false);
            setPostContent('');
            setSelectedPlatforms([]);
        }, 3000);
    };

    const togglePlatform = (id) => {
        if (selectedPlatforms.includes(id)) {
            setSelectedPlatforms(selectedPlatforms.filter(p => p !== id));
        } else {
            setSelectedPlatforms([...selectedPlatforms, id]);
        }
    };

    return (
        <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Header Tabs */}
            <div style={{ display: 'flex', borderBottom: '1px solid #e2e8f0', marginBottom: '2rem' }}>
                {['overview', 'create', 'ratemyagent', 'analytics'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        style={{
                            padding: '1rem 1.5rem',
                            fontWeight: '600',
                            color: activeTab === tab ? 'var(--color-primary)' : 'var(--text-muted)',
                            borderBottom: activeTab === tab ? '2px solid var(--color-primary)' : 'none',
                            textTransform: 'capitalize',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        {tab === 'ratemyagent' ? 'RateMyAgent' : tab}
                    </button>
                ))}
            </div>

            <div style={{ flex: 1, overflowY: 'auto' }}>
                {activeTab === 'overview' && (
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Recent Activity</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {recentPosts.map(post => (
                                    <div key={post.id} className="glass-panel" style={{ padding: '1.5rem', borderRadius: '1rem', display: 'flex', gap: '1rem' }}>
                                        <div style={{ fontSize: '2rem' }}>
                                            {platforms.find(p => p.id === post.platform)?.icon}
                                        </div>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                                <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>{post.platform}</span>
                                                <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{post.date}</span>
                                            </div>
                                            <p style={{ color: 'var(--text-main)', marginBottom: '0.5rem' }}>{post.content}</p>
                                            <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                                <span>❤️ {post.likes}</span>
                                                <span>💬 {post.comments}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1rem' }}>Quick Stats</h3>
                            <div className="glass-panel" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
                                <div style={{ marginBottom: '1.5rem' }}>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Total Reach (7d)</div>
                                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>12.5K</div>
                                    <div style={{ color: '#16a34a', fontSize: '0.875rem' }}>↑ 15% vs last week</div>
                                </div>
                                <div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Engagement Rate</div>
                                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>4.8%</div>
                                    <div style={{ color: '#16a34a', fontSize: '0.875rem' }}>↑ 0.5% vs last week</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'create' && (
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1rem' }}>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Create New Post</h3>

                            {/* Platform Selector */}
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', marginBottom: '1rem', fontWeight: '500' }}>Select Platforms</label>
                                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                    {platforms.map(p => (
                                        <button
                                            key={p.id}
                                            onClick={() => togglePlatform(p.id)}
                                            style={{
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '0.5rem',
                                                padding: '0.75rem 1.25rem',
                                                borderRadius: '2rem',
                                                border: selectedPlatforms.includes(p.id) ? '2px solid var(--color-primary)' : '1px solid #e2e8f0',
                                                background: selectedPlatforms.includes(p.id) ? '#eff6ff' : 'white',
                                                color: selectedPlatforms.includes(p.id) ? 'var(--color-primary)' : 'var(--text-main)',
                                                cursor: 'pointer',
                                                transition: 'all 0.2s'
                                            }}
                                        >
                                            <span>{p.icon}</span>
                                            <span>{p.name}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* AI Content Generator */}
                            <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '1rem', marginBottom: '2rem', border: '1px solid #e2e8f0' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                    <h4 style={{ fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        ✨ AI Content Assistant
                                    </h4>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <select
                                            value={contentType}
                                            onChange={e => setContentType(e.target.value)}
                                            className="input"
                                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}
                                        >
                                            <option value="listing">Listing</option>
                                            <option value="story">Story</option>
                                            <option value="branding">Branding</option>
                                        </select>
                                        <select
                                            value={aiTone}
                                            onChange={e => setAiTone(e.target.value)}
                                            className="input"
                                            style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}
                                        >
                                            <option value="professional">Professional</option>
                                            <option value="fun">Fun & Energetic</option>
                                            <option value="minimal">Minimalist</option>
                                        </select>
                                    </div>
                                </div>
                                <button
                                    onClick={handleGenerateAI}
                                    disabled={isGenerating}
                                    className="btn btn-primary"
                                    style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                                >
                                    {isGenerating ? 'Generating...' : 'Generate Draft with AI'}
                                </button>
                            </div>

                            {/* Post Content */}
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Post Content</label>
                                <textarea
                                    value={postContent}
                                    onChange={e => setPostContent(e.target.value)}
                                    className="input"
                                    style={{ width: '100%', minHeight: '150px', padding: '1rem', lineHeight: '1.5' }}
                                    placeholder="Write your post here or use AI to generate..."
                                />
                            </div>

                            {showSuccess && (
                                <div className="animate-fade-in" style={{ background: '#dcfce7', color: '#166534', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1rem', textAlign: 'center' }}>
                                    ✅ Post scheduled successfully!
                                </div>
                            )}

                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                                <button
                                    onClick={handlePost}
                                    disabled={selectedPlatforms.length === 0 || !postContent}
                                    className="btn btn-primary"
                                    style={{ padding: '1rem 2rem', opacity: (selectedPlatforms.length === 0 || !postContent) ? 0.5 : 1 }}
                                >
                                    Schedule Post
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'ratemyagent' && (
                    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>RateMyAgent Reviews</h3>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            {reviews.map(review => (
                                <div key={review.id} className="glass-panel" style={{ padding: '1.5rem', borderRadius: '1rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                        <div>
                                            <div style={{ fontWeight: '600', fontSize: '1.125rem' }}>{review.client}</div>
                                            <div style={{ color: '#fbbf24' }}>{'★'.repeat(review.rating)}</div>
                                        </div>
                                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>via {review.source}</div>
                                    </div>
                                    <p style={{ color: 'var(--text-main)', marginBottom: '1.5rem', fontStyle: 'italic' }}>"{review.text}"</p>
                                    <button
                                        onClick={() => {
                                            setPostContent(`🙏 So grateful for these kind words from ${review.client}!\n\n"${review.text}"\n\nIt was a pleasure working with you to achieve this great result. #ClientLove #RateMyAgent #RealEstateSuccess`);
                                            setActiveTab('create');
                                            setSelectedPlatforms(['facebook', 'linkedin']);
                                        }}
                                        className="btn"
                                        style={{ background: '#f0f9ff', color: 'var(--color-primary)', border: '1px solid #bae6fd' }}
                                    >
                                        Share as Post
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'analytics' && (
                    <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                        <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Performance Analytics</h3>

                        {/* AI Insight Alert */}
                        <div style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', padding: '1.5rem', borderRadius: '1rem', marginBottom: '2rem', border: '1px solid #bae6fd', display: 'flex', gap: '1rem', alignItems: 'start' }}>
                            <div style={{ fontSize: '1.5rem' }}>💡</div>
                            <div>
                                <h4 style={{ fontWeight: '600', color: '#0369a1', marginBottom: '0.5rem' }}>AI Optimization Insight</h4>
                                <p style={{ color: '#0c4a6e' }}>
                                    Your video content on <strong>TikTok</strong> receives <strong>2.5x more engagement</strong> when posted on Tuesdays between 6 PM - 8 PM. Consider scheduling your next property tour for this window!
                                </p>
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1rem', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white' }}>
                                <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                                    [Mock Bar Chart: Engagement by Platform]
                                    <div style={{ marginTop: '1rem', fontSize: '0.875rem' }}>Instagram (45%), Facebook (30%), LinkedIn (25%)</div>
                                </div>
                            </div>
                            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1rem', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'white' }}>
                                <div style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
                                    [Mock Line Chart: Follower Growth]
                                    <div style={{ marginTop: '1rem', fontSize: '0.875rem' }}>Steady upward trend (+120 this month)</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SocialMediaHub;
