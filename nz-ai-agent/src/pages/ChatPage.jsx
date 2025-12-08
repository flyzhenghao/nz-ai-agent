import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import ChatBubble from '../components/ChatBubble';
import ChatInput from '../components/ChatInput';
import LanguageToggle from '../components/LanguageToggle';
import PropertyCard from '../components/PropertyCard';
import CmaReport from '../components/CmaReport';
import { parseRequirements, getNextQuestion } from '../utils/requirementParser';

const ChatPage = ({ user, onLogout }) => {
    const { t, language } = useLanguage();
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [step, setStep] = useState(0); // 0: Role Selection, 100+: Seller Flow

    // Buyer Flow State
    const [buyerState, setBuyerState] = useState({
        status: 'IDLE', // 'IDLE', 'DISCOVERY', 'SUMMARY', 'DONE'
        missingFields: ['location', 'budget', 'bedrooms']
    });

    const [userData, setUserData] = useState({
        role: '', location: '', budget: '', bedrooms: '', bathrooms: '', land: '',
        constraints: [], email: user?.email || '', frequency: '', selectedProperties: [],
        address: '', agentPref: '', recommendedAgent: null,
        // Post-flow flags
        emailRequested: false,
        emailSkipped: false,
        resultsShown: false,
        openHomeAsked: false
    });
    const [smsContent, setSmsContent] = useState('');
    const [isEditingSms, setIsEditingSms] = useState(false);
    const messagesEndRef = useRef(null);
    const hasInitialized = useRef(false);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const saveClientData = (finalData) => {
        const clients = JSON.parse(localStorage.getItem('clients') || '[]');
        const newClient = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            status: 'New Lead',
            ...finalData
        };
        localStorage.setItem('clients', JSON.stringify([newClient, ...clients]));
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    // Update email if user prop changes
    useEffect(() => {
        if (user?.email) {
            setUserData(prev => ({ ...prev, email: user.email }));
        }
    }, [user]);

    // Initial Greeting
    useEffect(() => {
        if (!hasInitialized.current) {
            hasInitialized.current = true;
            addAiMessage(t('chat.welcome'));
            setTimeout(() => {
                setMessages(prev => [...prev, {
                    type: 'options',
                    options: [
                        { label: t('chat.role_buyer'), value: 'buyer' },
                        { label: t('chat.role_seller'), value: 'seller' }
                    ]
                }]);
            }, 500);
        }
    }, [language]);

    const addAiMessage = (text) => {
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, { text, isAi: true }]);
        }, 1000);
    };

    const handleUserResponse = (text, value = null) => {
        // Don't remove results, selection cards, or CMA reports
        setMessages(prev => prev.filter(m => m.type !== 'options' && m.type !== 'suggestions'));
        setMessages(prev => [...prev, { text, isAi: false }]);

        const nextValue = value || text;

        if (step === 0) {
            processRoleSelection(nextValue);
        } else if (userData.role === 'buyer') {
            processBuyerFlow(text, nextValue);
        } else {
            processSellerFlow(step, nextValue);
        }
    };

    const processRoleSelection = (value) => {
        setUserData(prev => ({ ...prev, role: value }));
        if (value === 'buyer') {
            setStep(1); // Switch to Buyer Mode (managed by buyerState)
            setBuyerState(prev => ({ ...prev, status: 'DISCOVERY' }));
            addAiMessage("Hello! I'm your dedicated property specialist. To get started, could you tell me a bit about what you're looking for? (e.g., 'A 3-bedroom family home in Remuera under $2M')");
        } else {
            setStep(100);
            addAiMessage(t('chat.ask_address'));
        }
    };

    // --- INTELLIGENT BUYER FLOW ---
    const processBuyerFlow = (text, value) => {
        if (buyerState.status === 'DISCOVERY') {
            // 1. Parse Input
            const extracted = parseRequirements(text);

            // 2. Merge with existing data
            const updatedData = { ...userData };
            if (extracted.location) updatedData.location = extracted.location;
            if (extracted.budget) updatedData.budget = extracted.budget;
            if (extracted.bedrooms) updatedData.bedrooms = extracted.bedrooms;
            if (extracted.bathrooms) updatedData.bathrooms = extracted.bathrooms;
            if (extracted.features.length > 0) {
                updatedData.constraints = [...new Set([...updatedData.constraints, ...extracted.features])];
            }
            setUserData(updatedData);

            // 3. Determine next step
            const nextQuestion = getNextQuestion(updatedData);

            if (nextQuestion) {
                // Still missing info
                addAiMessage(nextQuestion);
            } else {
                // All critical info gathered -> Move to Summary
                setBuyerState(prev => ({ ...prev, status: 'SUMMARY' }));
                showSummary(updatedData);
            }
        } else if (buyerState.status === 'SUMMARY') {
            if (value === 'CONFIRM') {
                setBuyerState(prev => ({ ...prev, status: 'DONE' }));
                askSubscription();
            } else if (value === 'MODIFY') {
                setBuyerState(prev => ({ ...prev, status: 'DISCOVERY' }));
                addAiMessage("No problem. What would you like to change? (e.g., 'Change budget to $1.8M')");
            } else {
                // User typed something during summary, treat as modification
                setBuyerState(prev => ({ ...prev, status: 'DISCOVERY' }));
                processBuyerFlow(text, value); // Recurse to parse the change
            }
        } else if (buyerState.status === 'DONE') {
            // Post-search flow (Subscription, Results, etc.)

            if (!userData.emailRequested) {
                if (value === 'YES') {
                    // Check if we already have email (from login)
                    if (userData.email) {
                        setUserData(prev => ({ ...prev, emailRequested: true }));
                        // Skip asking email, go straight to frequency
                        addAiMessage(t('chat.ask_frequency'));
                        setTimeout(() => {
                            setMessages(prev => [...prev, {
                                type: 'options',
                                options: [
                                    { label: t('chat.freq_instant'), value: 'Instant' },
                                    { label: t('chat.freq_daily'), value: 'Daily' },
                                    { label: t('chat.freq_weekly'), value: 'Weekly' }
                                ]
                            }]);
                        }, 500);
                    } else {
                        setUserData(prev => ({ ...prev, emailRequested: true }));
                        addAiMessage(t('chat.ask_email'));
                    }
                } else if (value === 'NO') {
                    setUserData(prev => ({ ...prev, emailRequested: true, emailSkipped: true }));
                    showResults();
                }
            } else if (!userData.email && !userData.emailSkipped) {
                setUserData(prev => ({ ...prev, email: value }));
                addAiMessage(t('chat.ask_frequency'));
                setTimeout(() => {
                    setMessages(prev => [...prev, {
                        type: 'options',
                        options: [
                            { label: t('chat.freq_instant'), value: 'Instant' },
                            { label: t('chat.freq_daily'), value: 'Daily' },
                            { label: t('chat.freq_weekly'), value: 'Weekly' }
                        ]
                    }]);
                }, 500);
            } else if (userData.email && !userData.frequency) {
                setUserData(prev => ({ ...prev, frequency: value }));
                showResults();
            } else if (userData.resultsShown && !userData.openHomeAsked) {
                if (value === 'YES') {
                    setUserData(prev => ({ ...prev, openHomeAsked: true }));
                    addAiMessage(t('chat.ask_select_properties'));
                    showSelectableResults();
                } else {
                    addAiMessage("Thank you! An agent will be in touch shortly.");
                }
            } else if (userData.openHomeAsked) {
                if (value === 'DONE') {
                    generateRoute();
                    saveClientData(userData);
                }
            }
        }
    };

    const showSummary = (data) => {
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            const summary = `
        Location: ${data.location || 'Not specified'}
        Budget: ${data.budget || 'Not specified'}
        Bedrooms: ${data.bedrooms || 'Not specified'}
        Bathrooms: ${data.bathrooms || 'Not specified'}
        Features: ${data.constraints.join(', ') || 'None'}
      `;

            setMessages(prev => [...prev, {
                text: "Thank you. I've put together a brief based on our chat. Please check if this looks right:\n" + summary,
                isAi: true
            }]);

            setTimeout(() => {
                setMessages(prev => [...prev, {
                    type: 'options',
                    options: [
                        { label: t('chat.confirm_btn'), value: 'CONFIRM' },
                        { label: t('chat.modify_btn'), value: 'MODIFY' }
                    ]
                }]);
            }, 500);
        }, 1000);
    };

    // --- SELLER FLOW (Legacy Step-Based) ---
    const processSellerFlow = (currentStep, value) => {
        if (currentStep === 100) { // Address Input
            setUserData(prev => ({ ...prev, address: value }));
            setStep(101);
            generateCma(value);
        } else if (currentStep === 103) { // Satisfaction
            if (value === 'YES') {
                setStep(105);
                askAgentPref();
            } else {
                setStep(104);
                addAiMessage(t('chat.ask_feedback'));
            }
        } else if (currentStep === 104) { // Feedback -> Regenerate
            addAiMessage(t('chat.regenerating'));
            setTimeout(() => {
                generateCma(userData.address, true); // Regenerate
            }, 2000);
        } else if (currentStep === 105) { // Agent Pref
            setUserData(prev => ({ ...prev, agentPref: value }));
            setStep(106);
            recommendAgent(value);
        } else if (currentStep === 106) { // After Agent -> Ask SMS
            // This step is triggered automatically after recommendAgent finishes
        } else if (currentStep === 107) { // SMS Yes/No
            if (value === 'YES') {
                setStep(108);
                showSmsTemplate();
            } else {
                addAiMessage("Thank you! The agent will be in touch via other channels.");
            }
        } else if (currentStep === 108) { // Send SMS
            if (value === 'SEND_CONFIRMED') {
                addAiMessage(t('chat.sms_sent'));
                saveClientData(userData); // Save Seller Data
            }
        }
    };

    // --- SHARED / LEGACY HELPERS ---
    const askSubscription = () => {
        addAiMessage(t('chat.ask_subscription'));
        setTimeout(() => {
            setMessages(prev => [...prev, {
                type: 'options',
                options: [
                    { label: 'Yes', value: 'YES' },
                    { label: 'No', value: 'NO' }
                ]
            }]);
        }, 500);
    };

    const mockProperties = [
        {
            id: 1,
            address: "123 Queen Street, Auckland Central",
            price: "$1,200,000",
            bedrooms: 3,
            bathrooms: 2,
            carparks: 1,
            landArea: 150,
            image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b91d?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 2,
            address: "45 Remuera Road, Remuera",
            price: "$2,500,000",
            bedrooms: 4,
            bathrooms: 3,
            carparks: 2,
            landArea: 600,
            image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 3,
            address: "88 Ponsonby Road, Ponsonby",
            price: "$1,850,000",
            bedrooms: 3,
            bathrooms: 2,
            carparks: 1,
            landArea: 300,
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80"
        }
    ];

    const parseBudget = (budgetStr) => {
        if (!budgetStr) return { min: null, max: null };
        const clean = budgetStr.toLowerCase().replace(/,/g, '');
        let num = parseFloat(clean.match(/[\d.]+/)?.[0]);
        if (!num) return { min: null, max: null };

        if (clean.includes('k')) num *= 1000;
        if (clean.includes('m') || clean.includes('million')) num *= 1000000;

        // Simple heuristic: if user says "around 1.5m", we search 1.2m to 1.8m
        return { min: num * 0.8, max: num * 1.2 };
    };

    const fetchRealProperties = async () => {
        try {
            const { min, max } = parseBudget(userData.budget);
            const beds = parseInt(userData.bedrooms) || 3;
            const location = userData.location || 'auckland';

            const params = new URLSearchParams({
                location,
                minPrice: min ? Math.floor(min) : '',
                maxPrice: max ? Math.floor(max) : '',
                bedrooms: beds
            });

            const res = await fetch(`http://localhost:3001/api/search?${params}`);
            const data = await res.json();
            return data.success ? data.data : [];
        } catch (err) {
            console.error("Failed to fetch properties", err);
            return [];
        }
    };

    const showResults = async () => {
        setUserData(prev => ({ ...prev, resultsShown: true }));
        addAiMessage(t('chat.searching'));

        // Fetch Real Data
        const realProperties = await fetchRealProperties();

        setTimeout(() => {
            addAiMessage(t('chat.results_intro'));

            // Fetch Off-Market properties (Local Mock)
            const offMarketProps = JSON.parse(localStorage.getItem('properties') || '[]')
                .filter(p => p.visibility === 'public');

            const formattedOffMarket = offMarketProps.map(p => ({
                id: `off-${p.id}`,
                address: p.address,
                price: p.valuation,
                bedrooms: '3', // Mock default
                bathrooms: '2',
                carparks: '2',
                landArea: '500',
                image: 'https://images.unsplash.com/photo-1600596542815-27838eb2db33?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
                status: 'Off-Market',
                agentContact: 'Agent Smith: 021 123 4567',
                description: `Exclusive off-market opportunity. ${p.reason}. ${p.plan}`
            }));

            // Combine Real + Off-Market + Mock Fallback if needed
            let allResults = [...formattedOffMarket, ...realProperties];

            if (allResults.length === 0) {
                allResults = mockProperties; // Fallback if scraper fails/returns 0
            }

            setTimeout(() => {
                setMessages(prev => [...prev, {
                    type: 'results',
                    data: allResults,
                    selectable: false
                }]);

                setTimeout(() => {
                    addAiMessage(t('chat.ask_openhome'));
                    setMessages(prev => [...prev, {
                        type: 'options',
                        options: [
                            { label: 'Yes', value: 'YES' },
                            { label: 'No', value: 'NO' }
                        ]
                    }]);
                }, 2000);
            }, 1000);
        }, 2000);
    };

    const showSelectableResults = () => {
        setMessages(prev => [...prev, {
            type: 'results',
            data: mockProperties,
            selectable: true
        }]);

        setTimeout(() => {
            setMessages(prev => [...prev, {
                type: 'options',
                options: [
                    { label: 'Generate Route', value: 'DONE' }
                ]
            }]);
        }, 500);
    };

    const togglePropertySelection = (property) => {
        setUserData(prev => {
            const exists = prev.selectedProperties.find(p => p.id === property.id);
            if (exists) {
                return { ...prev, selectedProperties: prev.selectedProperties.filter(p => p.id !== property.id) };
            } else {
                return { ...prev, selectedProperties: [...prev.selectedProperties, property] };
            }
        });
    };

    const generateRoute = () => {
        addAiMessage(t('chat.generate_route'));
        setTimeout(() => {
            if (userData.selectedProperties.length === 0) {
                addAiMessage("No properties selected.");
                return;
            }
            const addresses = userData.selectedProperties.map(p => encodeURIComponent(p.address)).join('/');
            const mapUrl = `https://www.google.com/maps/dir/${addresses}`;

            addAiMessage(t('chat.route_ready'));
            setMessages(prev => [...prev, {
                type: 'link',
                url: mapUrl,
                label: t('chat.view_map')
            }]);
        }, 1500);
    };

    const generateCma = (address, isRegen = false) => {
        addAiMessage(t('chat.generating_cma'));
        setTimeout(() => {
            addAiMessage(t('chat.cma_ready'));

            // Mock CMA Report
            const mockReport = {
                address: address,
                valuations: {
                    cv: "$1,450,000",
                    homes: "$1,480,000",
                    oneroof: "$1,460,000",
                    ai: isRegen ? "$1,520,000" : "$1,500,000" // Slightly higher on regen to simulate adjustment
                },
                soldNearby: [
                    { address: "10 Nearby St", price: "$1.4M", specs: "3 Bed, 2 Bath", analysis: "Similar condition, smaller land.", image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=200&q=80" },
                    { address: "5 Better Ave", price: "$1.6M", specs: "4 Bed, 2 Bath", analysis: "Superior renovation.", image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=200&q=80" }
                ],
                activeListings: [
                    { address: "22 Competitor Rd", price: "Asking $1.55M", specs: "3 Bed, 2 Bath", analysis: "Direct competitor.", image: "https://images.unsplash.com/photo-1600596542815-22b5c1275efb?auto=format&fit=crop&w=200&q=80" }
                ],
                stats: {
                    avgDays: "35 Days",
                    clearanceRate: "65%",
                    trend: "+2.5% (Last 3 Months)"
                },
                insights: "The market in your area is currently favoring sellers with renovated properties. Inventory levels are low, driving up competition for move-in ready homes."
            };

            setMessages(prev => [...prev, {
                type: 'cma',
                data: mockReport
            }]);

            setTimeout(() => {
                setStep(103);
                addAiMessage(t('chat.ask_satisfaction'));
                setMessages(prev => [...prev, {
                    type: 'options',
                    options: [
                        { label: 'Yes', value: 'YES' },
                        { label: 'No', value: 'NO' }
                    ]
                }]);
            }, 1000);

        }, 3000);
    };

    const askAgentPref = () => {
        addAiMessage(t('chat.ask_agent_pref'));
        setTimeout(() => {
            setMessages(prev => [...prev, {
                type: 'options',
                options: [
                    { label: t('chat.pref_sales'), value: 'Sales Volume' },
                    { label: t('chat.pref_rating'), value: 'Rating' },
                    { label: t('chat.pref_network'), value: 'Network' }
                ]
            }]);
        }, 500);
    };

    const recommendAgent = (pref) => {
        addAiMessage(t('chat.agent_recommendation'));
        setTimeout(() => {
            // Mock Agent
            const agent = {
                name: "Sarah Jenkins",
                agency: "Premium Real Estate",
                score: "9.8/10",
                reason: pref === 'Sales Volume' ? "Top 1% in sales volume in your area for 2024." :
                    pref === 'Rating' ? "Consistently rated 5 stars by 50+ sellers." : "Huge database of active buyers ready to view.",
                image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
            };

            setUserData(prev => ({ ...prev, recommendedAgent: agent }));

            setMessages(prev => [...prev, {
                type: 'agent',
                data: agent
            }]);

            // Ask for SMS
            setTimeout(() => {
                setStep(107);
                addAiMessage(t('chat.ask_sms'));
                setMessages(prev => [...prev, {
                    type: 'options',
                    options: [
                        { label: 'Yes', value: 'YES' },
                        { label: 'No', value: 'NO' }
                    ]
                }]);
            }, 1500);

        }, 1000);
    };

    const showSmsTemplate = () => {
        addAiMessage(t('chat.sms_template_intro'));
        const template = t('chat.sms_template')
            .replace('[Agent Name]', userData.recommendedAgent?.name || 'Agent')
            .replace('[Address]', userData.address || 'my property');
        setSmsContent(template);

        setTimeout(() => {
            setMessages(prev => [...prev, {
                type: 'sms_draft'
            }]);
        }, 500);
    };

    return (
        <div style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            background: '#f1f5f9'
        }}>
            {/* Header */}
            <div className="glass-panel" style={{
                padding: '1rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                zIndex: 10
            }}>
                <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--color-primary)' }}>
                    AI Agent
                </h2>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <LanguageToggle />
                    <button onClick={onLogout} className="btn" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem', background: '#f1f5f9', color: '#64748b' }}>
                        Logout
                    </button>
                </div>
            </div>

            {/* Chat Area */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '1rem',
                display: 'flex',
                flexDirection: 'column'
            }}>
                <div className="container" style={{ width: '100%', maxWidth: '800px' }}>
                    {messages.map((msg, idx) => (
                        <React.Fragment key={idx}>
                            {msg.type === 'options' || msg.type === 'suggestions' ? (
                                <div className="animate-fade-in" style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center', marginBottom: '1rem', flexWrap: 'wrap' }}>
                                    {msg.options.map(opt => (
                                        <button
                                            key={opt.value}
                                            onClick={() => handleUserResponse(opt.label, opt.value)}
                                            className="btn"
                                            style={{
                                                background: 'white',
                                                border: '1px solid var(--color-primary)',
                                                color: 'var(--color-primary)',
                                                marginBottom: '0.5rem'
                                            }}
                                        >
                                            {opt.label}
                                        </button>
                                    ))}
                                </div>
                            ) : msg.type === 'results' ? (
                                <div className="animate-fade-in" style={{ marginTop: '1rem' }}>
                                    {msg.data.map(property => {
                                        const isSelected = userData.selectedProperties.find(p => p.id === property.id);
                                        return (
                                            <div key={property.id} style={{
                                                border: msg.selectable && isSelected ? '2px solid var(--color-primary)' : '2px solid transparent',
                                                borderRadius: '1rem',
                                                marginBottom: '1rem'
                                            }}>
                                                <PropertyCard
                                                    property={property}
                                                    onClick={() => {
                                                        if (property.status === 'Off-Market') {
                                                            addAiMessage(`Off-Market Property Details:\n\nAddress: ${property.address}\nPrice Guide: ${property.price}\n\n${property.description}\n\nContact: ${property.agentContact}`);
                                                        } else {
                                                            msg.selectable ? togglePropertySelection(property) : alert('View Details: ' + property.address)
                                                        }
                                                    }}
                                                />
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : msg.type === 'link' ? (
                                <div className="animate-fade-in" style={{ textAlign: 'center', marginBottom: '1rem' }}>
                                    <a
                                        href={msg.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn btn-primary"
                                    >
                                        {msg.label}
                                    </a>
                                </div>
                            ) : msg.type === 'cma' ? (
                                <CmaReport report={msg.data} onDownload={() => alert('Downloading PDF...')} />
                            ) : msg.type === 'agent' ? (
                                <div className="animate-fade-in" style={{ background: 'white', padding: '1.5rem', borderRadius: '1rem', boxShadow: 'var(--shadow-md)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                    <img src={msg.data.image} alt={msg.data.name} style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover' }} />
                                    <div>
                                        <h4 style={{ fontSize: '1.125rem', fontWeight: '600' }}>{msg.data.name}</h4>
                                        <p style={{ color: 'var(--text-muted)' }}>{msg.data.agency}</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.5rem 0' }}>
                                            <span style={{ background: '#dbeafe', color: '#1e40af', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontSize: '0.875rem', fontWeight: '600' }}>Match Score: {msg.data.score}</span>
                                        </div>
                                        <p style={{ fontSize: '0.875rem' }}>{msg.data.reason}</p>
                                    </div>
                                </div>
                            ) : msg.type === 'sms_draft' ? (
                                <div className="animate-fade-in" style={{ background: 'white', padding: '1rem', borderRadius: '1rem', marginBottom: '1rem', border: '1px solid #e2e8f0', width: '100%' }}>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', fontSize: '0.875rem' }}>
                                        {t('chat.sms_content_label')}
                                    </label>

                                    {isEditingSms ? (
                                        <textarea
                                            value={smsContent}
                                            onChange={(e) => setSmsContent(e.target.value)}
                                            style={{ width: '100%', padding: '0.5rem', borderRadius: '0.5rem', border: '1px solid #cbd5e1', minHeight: '80px', marginBottom: '1rem', fontFamily: 'inherit' }}
                                        />
                                    ) : (
                                        <div style={{ background: '#f8fafc', padding: '0.75rem', borderRadius: '0.5rem', marginBottom: '1rem', fontStyle: 'italic', whiteSpace: 'pre-wrap' }}>
                                            "{smsContent}"
                                        </div>
                                    )}

                                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                        {isEditingSms ? (
                                            <>
                                                <button onClick={() => setIsEditingSms(false)} className="btn" style={{ background: '#94a3b8', color: 'white' }}>
                                                    {t('chat.cancel_edit')}
                                                </button>
                                                <button onClick={() => handleUserResponse(t('chat.confirm_sms'), 'SEND_CONFIRMED')} className="btn btn-primary">
                                                    {t('chat.confirm_sms')}
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button onClick={() => setIsEditingSms(true)} className="btn" style={{ background: 'white', border: '1px solid var(--color-primary)', color: 'var(--color-primary)' }}>
                                                    {t('chat.edit_sms')}
                                                </button>
                                                <button onClick={() => handleUserResponse(t('chat.send_sms'), 'SEND_CONFIRMED')} className="btn btn-primary">
                                                    {t('chat.send_sms')}
                                                </button>
                                            </>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <ChatBubble message={msg.text} isAi={msg.isAi} />
                            )}
                        </React.Fragment>
                    ))}

                    {isTyping && (
                        <div style={{ display: 'flex', gap: '0.25rem', padding: '1rem', opacity: 0.5 }}>
                            <span className="animate-bounce">●</span>
                            <span className="animate-bounce" style={{ animationDelay: '0.1s' }}>●</span>
                            <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>●</span>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Area */}
            <div style={{ padding: '1rem', background: 'var(--bg-main)' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <ChatInput onSend={handleUserResponse} disabled={isTyping} />
                </div>
            </div>
        </div>
    );
};

export default ChatPage;
