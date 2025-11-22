import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import LanguageToggle from '../components/LanguageToggle';
import SocialMediaHub from '../components/SocialMediaHub';

const AgentDashboard = ({ user, onLogout, onUpdateUser }) => {
    const { t } = useLanguage();
    const [activeTab, setActiveTab] = useState('clients'); // 'clients', 'properties', 'social'
    const [clients, setClients] = useState([]);
    const [selectedClient, setSelectedClient] = useState(null);

    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [profileData, setProfileData] = useState({
        name: '',
        phone: '',
        company: '',
        avatar: '',
        social: {
            facebook: '',
            instagram: '',
            linkedin: '',
            tiktok: '',
            youtube: ''
        }
    });

    useEffect(() => {
        if (user) {
            setProfileData({
                name: user.name || '',
                phone: user.phone || '',
                company: user.company || '',
                avatar: user.avatar || '',
                social: user.social || { facebook: '', instagram: '', linkedin: '', tiktok: '', youtube: '' }
            });
        }
    }, [user]);

    const handleUpdateProfile = () => {
        onUpdateUser(profileData);
        setShowProfileModal(false);
    };

    // Properties State
    const [properties, setProperties] = useState([]);
    const [showAddProperty, setShowAddProperty] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [newProperty, setNewProperty] = useState({
        address: '',
        valuation: '',
        reason: '',
        plan: '',
        visibility: 'private',
        status: 'off_market',
        bedrooms: '',
        bathrooms: '',
        floorArea: '',
        landArea: ''
    });

    useEffect(() => {
        // Load clients
        const storedClients = JSON.parse(localStorage.getItem('clients') || '[]');
        setClients(storedClients);

        // Load properties
        const storedProperties = JSON.parse(localStorage.getItem('properties') || '[]');
        setProperties(storedProperties);
    }, []);

    const handleFetchInfo = () => {
        // Mock fetch info based on address
        if (!newProperty.address) return;
        setNewProperty(prev => ({
            ...prev,
            valuation: '$1,250,000 - $1,350,000',
            reason: prev.reason || 'Upsizing to lifestyle block',
            plan: prev.plan || 'Quiet listing, invite-only open homes',
            bedrooms: '4',
            bathrooms: '2.5',
            floorArea: '210',
            landArea: '650'
        }));
    };

    const handleEditProperty = (property) => {
        setNewProperty(property);
        setEditingId(property.id);
        setShowAddProperty(true);
    };

    const handleSaveProperty = () => {
        let updatedProperties;
        if (editingId) {
            updatedProperties = properties.map(p => p.id === editingId ? { ...newProperty, id: editingId } : p);
        } else {
            const property = {
                id: Date.now(),
                ...newProperty
            };
            updatedProperties = [property, ...properties];
        }

        setProperties(updatedProperties);
        localStorage.setItem('properties', JSON.stringify(updatedProperties));
        setShowAddProperty(false);
        setEditingId(null);
        setNewProperty({
            address: '', valuation: '', reason: '', plan: '', visibility: 'private', status: 'off_market',
            bedrooms: '', bathrooms: '', floorArea: '', landArea: ''
        });
    };

    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc', display: 'flex' }}>
            {/* Sidebar */}
            <div style={{
                width: '300px',
                background: 'white',
                borderRight: '1px solid #e2e8f0',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <div style={{ padding: '1.5rem', borderBottom: '1px solid #e2e8f0' }}>
                    <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--color-secondary)' }}>
                        {t('dashboard.title')}
                    </h2>
                </div>

                {/* Tabs */}
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <button
                        onClick={() => setActiveTab('clients')}
                        style={{
                            padding: '1rem 1.5rem',
                            textAlign: 'left',
                            fontWeight: '600',
                            color: activeTab === 'clients' ? 'var(--color-primary)' : 'var(--text-muted)',
                            background: activeTab === 'clients' ? '#eff6ff' : 'transparent',
                            borderLeft: activeTab === 'clients' ? '4px solid var(--color-primary)' : '4px solid transparent',
                            cursor: 'pointer'
                        }}
                    >
                        {t('dashboard.clients')}
                    </button>
                    <button
                        onClick={() => setActiveTab('properties')}
                        style={{
                            padding: '1rem 1.5rem',
                            textAlign: 'left',
                            fontWeight: '600',
                            color: activeTab === 'properties' ? 'var(--color-primary)' : 'var(--text-muted)',
                            background: activeTab === 'properties' ? '#eff6ff' : 'transparent',
                            borderLeft: activeTab === 'properties' ? '4px solid var(--color-primary)' : '4px solid transparent',
                            cursor: 'pointer'
                        }}
                    >
                        {t('dashboard.properties')}
                    </button>
                    <button
                        onClick={() => setActiveTab('social')}
                        style={{
                            padding: '1rem 1.5rem',
                            textAlign: 'left',
                            fontWeight: '600',
                            color: activeTab === 'social' ? 'var(--color-primary)' : 'var(--text-muted)',
                            background: activeTab === 'social' ? '#eff6ff' : 'transparent',
                            borderLeft: activeTab === 'social' ? '4px solid var(--color-primary)' : '4px solid transparent',
                            cursor: 'pointer'
                        }}
                    >
                        Social Media Hub
                    </button>
                </div>

                <div style={{ flex: 1, overflowY: 'auto' }}>
                    {activeTab === 'clients' && (
                        clients.length === 0 ? (
                            <div style={{ padding: '1.5rem', color: 'var(--text-muted)' }}>No active clients</div>
                        ) : (
                            clients.map(client => (
                                <div
                                    key={client.id}
                                    onClick={() => setSelectedClient(client)}
                                    style={{
                                        padding: '1rem 1.5rem',
                                        cursor: 'pointer',
                                        background: selectedClient?.id === client.id ? '#f1f5f9' : 'transparent',
                                        borderBottom: '1px solid #f1f5f9'
                                    }}
                                >
                                    <div style={{ fontWeight: '600' }}>{client.role === 'buyer' ? 'Buyer' : 'Seller'} Request</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                        {new Date(client.timestamp).toLocaleDateString()}
                                    </div>
                                    <div style={{
                                        display: 'inline-block',
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '1rem',
                                        background: '#dbeafe',
                                        color: '#1e40af',
                                        fontSize: '0.75rem',
                                        marginTop: '0.5rem'
                                    }}>
                                        {client.status}
                                    </div>
                                </div>
                            ))
                        )
                    )}
                    {activeTab === 'properties' && (
                        <div>
                            <div style={{ padding: '1rem' }}>
                                <button
                                    onClick={() => {
                                        setEditingId(null);
                                        setNewProperty({
                                            address: '', valuation: '', reason: '', plan: '', visibility: 'private', status: 'off_market',
                                            bedrooms: '', bathrooms: '', floorArea: '', landArea: ''
                                        });
                                        setShowAddProperty(true);
                                    }}
                                    className="btn btn-primary"
                                    style={{ width: '100%' }}
                                >
                                    + {t('dashboard.add_property')}
                                </button>
                            </div>
                            {properties.map(prop => (
                                <div
                                    key={prop.id}
                                    onClick={() => handleEditProperty(prop)}
                                    style={{
                                        padding: '1rem 1.5rem',
                                        borderBottom: '1px solid #f1f5f9',
                                        cursor: 'pointer',
                                        background: editingId === prop.id ? '#f0f9ff' : 'transparent'
                                    }}
                                >
                                    <div style={{ fontWeight: '600' }}>{prop.address}</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>{prop.valuation}</div>
                                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                                        <span style={{
                                            fontSize: '0.75rem',
                                            padding: '0.125rem 0.375rem',
                                            borderRadius: '0.25rem',
                                            background: prop.visibility === 'public' ? '#dcfce7' : '#f1f5f9',
                                            color: prop.visibility === 'public' ? '#166534' : '#64748b'
                                        }}>
                                            {prop.visibility === 'public' ? 'Public' : 'Private'}
                                        </span>
                                        <span style={{
                                            fontSize: '0.75rem',
                                            padding: '0.125rem 0.375rem',
                                            borderRadius: '0.25rem',
                                            background: '#e0e7ff',
                                            color: '#3730a3'
                                        }}>
                                            {t(`dashboard.status_opts.${prop.status}`) || prop.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Main Content */}
            <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                    <LanguageToggle />

                    {/* User Profile Header */}
                    <div style={{ position: 'relative' }}>
                        <div
                            onClick={() => setShowUserMenu(!showUserMenu)}
                            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', padding: '0.5rem', borderRadius: '0.5rem', background: 'white', boxShadow: 'var(--shadow-sm)' }}
                        >
                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#e2e8f0', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                {user?.avatar ? (
                                    <img src={user.avatar} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                ) : (
                                    <span style={{ fontSize: '0.875rem', fontWeight: '600', color: '#64748b' }}>
                                        {user?.name?.charAt(0).toUpperCase() || 'A'}
                                    </span>
                                )}
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column' }}>
                                <span style={{ fontSize: '0.875rem', fontWeight: '600' }}>{user?.name || 'Agent'}</span>
                                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user?.company || 'Agency'}</span>
                            </div>
                        </div>

                        {/* Dropdown Menu */}
                        {showUserMenu && (
                            <div className="animate-fade-in" style={{
                                position: 'absolute',
                                top: '100%',
                                right: 0,
                                marginTop: '0.5rem',
                                background: 'white',
                                borderRadius: '0.5rem',
                                boxShadow: 'var(--shadow-lg)',
                                width: '150px',
                                zIndex: 50,
                                overflow: 'hidden'
                            }}>
                                <button
                                    onClick={() => { setShowProfileModal(true); setShowUserMenu(false); }}
                                    style={{ width: '100%', padding: '0.75rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', color: 'var(--text-main)', borderBottom: '1px solid #f1f5f9' }}
                                >
                                    Edit Profile
                                </button>
                                <button
                                    onClick={onLogout}
                                    style={{ width: '100%', padding: '0.75rem 1rem', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.875rem', color: '#ef4444' }}
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Profile Modal */}
                {showProfileModal && (
                    <div style={{
                        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100
                    }}>
                        <div className="glass-panel animate-fade-in" style={{ background: 'white', padding: '2rem', borderRadius: '1rem', width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>Edit Profile</h3>

                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Full Name</label>
                                <input
                                    type="text"
                                    value={profileData.name}
                                    onChange={e => setProfileData({ ...profileData, name: e.target.value })}
                                    className="input"
                                    style={{ width: '100%' }}
                                />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Phone</label>
                                <input
                                    type="text"
                                    value={profileData.phone}
                                    onChange={e => setProfileData({ ...profileData, phone: e.target.value })}
                                    className="input"
                                    style={{ width: '100%' }}
                                />
                            </div>
                            <div style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Company</label>
                                <input
                                    type="text"
                                    value={profileData.company}
                                    onChange={e => setProfileData({ ...profileData, company: e.target.value })}
                                    className="input"
                                    style={{ width: '100%' }}
                                />
                            </div>
                            <div style={{ marginBottom: '1.5rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: '500' }}>Avatar URL</label>
                                <input
                                    type="text"
                                    value={profileData.avatar}
                                    onChange={e => setProfileData({ ...profileData, avatar: e.target.value })}
                                    className="input"
                                    style={{ width: '100%' }}
                                    placeholder="https://..."
                                />
                            </div>

                            <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1.5rem', marginBottom: '1.5rem' }}>
                                <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '1rem', color: 'var(--color-secondary)' }}>Social Media Accounts</h4>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Facebook Handle</label>
                                        <input
                                            type="text"
                                            value={profileData.social?.facebook || ''}
                                            onChange={e => setProfileData({ ...profileData, social: { ...profileData.social, facebook: e.target.value } })}
                                            className="input"
                                            style={{ width: '100%' }}
                                            placeholder="@username"
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Instagram Handle</label>
                                        <input
                                            type="text"
                                            value={profileData.social?.instagram || ''}
                                            onChange={e => setProfileData({ ...profileData, social: { ...profileData.social, instagram: e.target.value } })}
                                            className="input"
                                            style={{ width: '100%' }}
                                            placeholder="@username"
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>LinkedIn URL</label>
                                        <input
                                            type="text"
                                            value={profileData.social?.linkedin || ''}
                                            onChange={e => setProfileData({ ...profileData, social: { ...profileData.social, linkedin: e.target.value } })}
                                            className="input"
                                            style={{ width: '100%' }}
                                            placeholder="linkedin.com/in/..."
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>TikTok Handle</label>
                                        <input
                                            type="text"
                                            value={profileData.social?.tiktok || ''}
                                            onChange={e => setProfileData({ ...profileData, social: { ...profileData.social, tiktok: e.target.value } })}
                                            className="input"
                                            style={{ width: '100%' }}
                                            placeholder="@username"
                                        />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>YouTube Channel</label>
                                        <input
                                            type="text"
                                            value={profileData.social?.youtube || ''}
                                            onChange={e => setProfileData({ ...profileData, social: { ...profileData.social, youtube: e.target.value } })}
                                            className="input"
                                            style={{ width: '100%' }}
                                            placeholder="Channel Name/URL"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div style={{ display: 'flex', gap: '1rem' }}>
                                <button onClick={handleUpdateProfile} className="btn btn-primary" style={{ flex: 1 }}>Save Changes</button>
                                <button onClick={() => setShowProfileModal(false)} className="btn" style={{ flex: 1, background: '#e2e8f0', color: '#334155' }}>Cancel</button>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'social' ? (
                    <SocialMediaHub user={user} />
                ) : activeTab === 'clients' ? (
                    selectedClient ? (
                        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1rem', marginBottom: '2rem' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
                                    {t('dashboard.persona')}
                                </h3>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Role</label>
                                        <div style={{ fontSize: '1.125rem', fontWeight: '500', textTransform: 'capitalize' }}>{selectedClient.role}</div>
                                    </div>
                                    {selectedClient.role === 'buyer' ? (
                                        <>
                                            <div>
                                                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Location</label>
                                                <div style={{ fontSize: '1.125rem', fontWeight: '500' }}>{selectedClient.location}</div>
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Budget</label>
                                                <div style={{ fontSize: '1.125rem', fontWeight: '500' }}>{selectedClient.budget}</div>
                                            </div>
                                            <div style={{ gridColumn: 'span 2' }}>
                                                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Requirements</label>
                                                <div style={{ fontSize: '1.125rem', fontWeight: '500' }}>
                                                    {selectedClient.bedrooms} Bed, {selectedClient.bathrooms} Bath
                                                    {selectedClient.land && `, ${selectedClient.land}`}
                                                </div>
                                                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
                                                    {selectedClient.constraints?.join(', ')}
                                                </div>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <div style={{ gridColumn: 'span 2' }}>
                                                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Property Address</label>
                                                <div style={{ fontSize: '1.125rem', fontWeight: '500' }}>{selectedClient.address}</div>
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Agent Preference</label>
                                                <div style={{ fontSize: '1.125rem', fontWeight: '500' }}>{selectedClient.agentPref || 'None'}</div>
                                            </div>
                                            <div>
                                                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.875rem' }}>Recommended Agent</label>
                                                <div style={{ fontSize: '1.125rem', fontWeight: '500' }}>{selectedClient.recommendedAgent?.name || 'Pending'}</div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1rem' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
                                    {t('dashboard.plan')}
                                </h3>
                                <div style={{ background: '#f0fdf4', padding: '1.5rem', borderRadius: '0.5rem', border: '1px solid #bbf7d0' }}>
                                    <h4 style={{ color: '#15803d', fontWeight: '600', marginBottom: '0.5rem' }}>Recommended Action</h4>
                                    <p style={{ color: '#166534' }}>
                                        {selectedClient.role === 'buyer' ? (
                                            `Based on the buyer profile for ${selectedClient.location}, immediately prepare a list of available properties in the ${selectedClient.budget} range. Schedule a follow-up call within 24 hours.`
                                        ) : (
                                            `Property at ${selectedClient.address} requires immediate attention. Review the generated CMA report and contact the client to discuss the valuation range. Prepare a listing presentation highlighting ${selectedClient.agentPref} strengths.`
                                        )}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '1.25rem' }}>
                            Select a client to view details
                        </div>
                    )
                ) : (
                    // Properties Tab Content
                    showAddProperty ? (
                        <div className="animate-fade-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            <div className="glass-panel" style={{ padding: '2rem', borderRadius: '1rem' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>
                                    {editingId ? t('dashboard.edit_prop') : t('dashboard.add_property')}
                                </h3>

                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>{t('dashboard.prop_address')}</label>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <input
                                            type="text"
                                            value={newProperty.address}
                                            onChange={(e) => setNewProperty({ ...newProperty, address: e.target.value })}
                                            className="input"
                                            style={{ flex: 1 }}
                                            placeholder="Enter address..."
                                        />
                                        <button onClick={handleFetchInfo} className="btn" style={{ background: '#e2e8f0', color: '#334155' }}>
                                            {t('dashboard.fetch_info')}
                                        </button>
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>{t('dashboard.valuation')}</label>
                                    <input
                                        type="text"
                                        value={newProperty.valuation}
                                        onChange={(e) => setNewProperty({ ...newProperty, valuation: e.target.value })}
                                        className="input"
                                        style={{ width: '100%' }}
                                    />
                                </div>

                                {/* Basic Info Section */}
                                <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#f8fafc', borderRadius: '0.5rem', border: '1px solid #e2e8f0' }}>
                                    <label style={{ display: 'block', marginBottom: '1rem', fontWeight: '600', color: 'var(--color-secondary)' }}>{t('dashboard.basic_info')}</label>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>{t('dashboard.bedrooms')}</label>
                                            <input
                                                type="number"
                                                value={newProperty.bedrooms}
                                                onChange={(e) => setNewProperty({ ...newProperty, bedrooms: e.target.value })}
                                                className="input"
                                                style={{ width: '100%' }}
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>{t('dashboard.bathrooms')}</label>
                                            <input
                                                type="number"
                                                value={newProperty.bathrooms}
                                                onChange={(e) => setNewProperty({ ...newProperty, bathrooms: e.target.value })}
                                                className="input"
                                                style={{ width: '100%' }}
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>{t('dashboard.floor_area')}</label>
                                            <input
                                                type="number"
                                                value={newProperty.floorArea}
                                                onChange={(e) => setNewProperty({ ...newProperty, floorArea: e.target.value })}
                                                className="input"
                                                style={{ width: '100%' }}
                                            />
                                        </div>
                                        <div>
                                            <label style={{ display: 'block', marginBottom: '0.25rem', fontSize: '0.875rem' }}>{t('dashboard.land_area')}</label>
                                            <input
                                                type="number"
                                                value={newProperty.landArea}
                                                onChange={(e) => setNewProperty({ ...newProperty, landArea: e.target.value })}
                                                className="input"
                                                style={{ width: '100%' }}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>{t('dashboard.reason')}</label>
                                    <textarea
                                        value={newProperty.reason}
                                        onChange={(e) => setNewProperty({ ...newProperty, reason: e.target.value })}
                                        className="input"
                                        style={{ width: '100%', minHeight: '80px' }}
                                    />
                                </div>

                                <div style={{ marginBottom: '1rem' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>{t('dashboard.listing_plan')}</label>
                                    <textarea
                                        value={newProperty.plan}
                                        onChange={(e) => setNewProperty({ ...newProperty, plan: e.target.value })}
                                        className="input"
                                        style={{ width: '100%', minHeight: '80px' }}
                                    />
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>{t('dashboard.visibility')}</label>
                                        <select
                                            value={newProperty.visibility}
                                            onChange={(e) => setNewProperty({ ...newProperty, visibility: e.target.value })}
                                            className="input"
                                            style={{ width: '100%' }}
                                        >
                                            <option value="private">{t('dashboard.private')}</option>
                                            <option value="public">{t('dashboard.public')}</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>{t('dashboard.status')}</label>
                                        <select
                                            value={newProperty.status}
                                            onChange={(e) => setNewProperty({ ...newProperty, status: e.target.value })}
                                            className="input"
                                            style={{ width: '100%' }}
                                        >
                                            <option value="inactive">{t('dashboard.status_opts.inactive')}</option>
                                            <option value="off_market">{t('dashboard.status_opts.off_market')}</option>
                                            <option value="active">{t('dashboard.status_opts.active')}</option>
                                            <option value="under_contract">{t('dashboard.status_opts.under_contract')}</option>
                                            <option value="unconditional">{t('dashboard.status_opts.unconditional')}</option>
                                            <option value="settled">{t('dashboard.status_opts.settled')}</option>
                                            <option value="withdraw">{t('dashboard.status_opts.withdraw')}</option>
                                        </select>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    <button onClick={handleSaveProperty} className="btn btn-primary" style={{ flex: 1 }}>
                                        {t('dashboard.save_prop')}
                                    </button>
                                    <button onClick={() => { setShowAddProperty(false); setEditingId(null); }} className="btn" style={{ flex: 1, background: '#cbd5e1' }}>
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '1.25rem' }}>
                            Select "Add Property" to manage off-market listings
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

export default AgentDashboard;
