import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import ChatBubble from '../components/ChatBubble';
import ChatInput from '../components/ChatInput';
import LanguageToggle from '../components/LanguageToggle';
import PropertyCard from '../components/PropertyCard';
import CmaReport from '../components/CmaReport';

const ChatPage = () => {
    const { t, language } = useLanguage();
    const [messages, setMessages] = useState([]);
    const [isTyping, setIsTyping] = useState(false);
    const [step, setStep] = useState(0);
    // Steps: 
    // 0: Role
    // Buyer: 1: Location, 2: Budget, 3: Bedrooms, 4: Bathrooms, 5: Land, 6: Suggestions, 7: Summary, 8: Ask Sub, 9: Email, 10: Freq, 11: Results, 12: Select
    // Seller: 100: Address, 101: Generating CMA, 102: Show CMA, 103: Satisfaction, 104: Feedback, 105: Agent Pref, 106: Show Agent, 107: Ask SMS, 108: Show Template

    const [userData, setUserData] = useState({
        role: '', location: '', budget: '', bedrooms: '', bathrooms: '', land: '',
        constraints: [], email: '', frequency: '', selectedProperties: [],
        address: '', agentPref: '', recommendedAgent: null
    });
    const [smsContent, setSmsContent] = useState('');
    const [isEditingSms, setIsEditingSms] = useState(false);
    const messagesEndRef = useRef(null);
    const hasInitialized = useRef(false); // Fix for double-render in Strict Mode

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
    }, [language]); // Note: language dependency might re-trigger if language changes, but hasInitialized prevents it. 
    // Ideally we reset hasInitialized if we want to restart flow on language change, but for now we keep history.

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
        processStep(step, nextValue);
    };

    const processStep = (currentStep, value) => {
        if (currentStep === 0) { // Role
            setUserData(prev => ({ ...prev, role: value }));
            if (value === 'buyer') {
                setStep(1);
                addAiMessage(t('chat.ask_location'));
            } else {
                setStep(100);
                addAiMessage(t('chat.ask_address'));
            }
        }
        // --- BUYER FLOW ---
        else if (currentStep === 1) { // Location
            setUserData(prev => ({ ...prev, location: value }));
            setStep(2);
            addAiMessage(t('chat.ask_budget'));
        } else if (currentStep === 2) { // Budget
            setUserData(prev => ({ ...prev, budget: value }));
            setStep(3);
            addAiMessage(t('chat.ask_bedrooms'));
        } else if (currentStep === 3) { // Bedrooms
            setUserData(prev => ({ ...prev, bedrooms: value }));
            setStep(4);
            addAiMessage(t('chat.ask_bathrooms'));
        } else if (currentStep === 4) { // Bathrooms
            setUserData(prev => ({ ...prev, bathrooms: value }));
            setStep(5);
            addAiMessage(t('chat.ask_land'));
        } else if (currentStep === 5) { // Land -> Suggestions
            setUserData(prev => ({ ...prev, land: value }));
            setStep(6);
            addAiMessage(t('chat.suggestions_intro'));
            setTimeout(() => {
                setMessages(prev => [...prev, {
                    type: 'suggestions',
                    options: [
                        { label: t('chat.suggestion_seaview'), value: 'Sea View' },
                        { label: t('chat.suggestion_flood'), value: 'No Flood Zone' },
                        { label: t('chat.suggestion_plaster'), value: 'No Plaster' },
                        { label: t('chat.confirm_btn'), value: 'DONE' }
                    ]
                }]);
            }, 1500);
        } else if (currentStep === 6) { // Handling Suggestions
            if (value === 'DONE') {
                setStep(7);
                showSummary();
            } else {
                setUserData(prev => ({
                    ...prev,
                    constraints: [...prev.constraints, value]
                }));
                setStep(7);
                showSummary();
            }
        } else if (currentStep === 7) { // Summary Confirmation
            if (value === 'CONFIRM') {
                setStep(8);
                askSubscription();
            } else {
                setStep(1);
                addAiMessage(t('chat.ask_location'));
            }
        } else if (currentStep === 8) { // Subscription Yes/No
            if (value === 'YES') {
                setStep(9);
                addAiMessage(t('chat.ask_email'));
            } else {
                setStep(11); // Skip to Results
                showResults();
            }
        } else if (currentStep === 9) { // Email Input
            setUserData(prev => ({ ...prev, email: value }));
            setStep(10);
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
        } else if (currentStep === 10) { // Frequency -> Results
            setUserData(prev => ({ ...prev, frequency: value }));
            setStep(11);
            showResults();
        } else if (currentStep === 11) { // Open Home Yes/No
            if (value === 'YES') {
                setStep(12);
                addAiMessage(t('chat.ask_select_properties'));
                showSelectableResults();
            } else {
                addAiMessage("Thank you! An agent will be in touch shortly.");
            }
        } else if (currentStep === 12) { // Property Selection Done
            if (value === 'DONE') {
                generateRoute();
                saveClientData(userData); // Save Buyer Data
            }
        }
        // --- SELLER FLOW ---
        else if (currentStep === 100) { // Address Input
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

    // --- BUYER HELPERS ---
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

    const showSummary = () => {
        setIsTyping(true);
        setTimeout(() => {
            setIsTyping(false);
            const summary = `
        Location: ${userData.location}
        Budget: ${userData.budget}
        Bedrooms: ${userData.bedrooms}
        Bathrooms: ${userData.bathrooms}
        Land: ${userData.land}
        Constraints: ${userData.constraints.join(', ') || 'None'}
      `;

            setMessages(prev => [...prev, {
                text: t('chat.summary_title') + '\n' + summary,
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

    const showResults = () => {
        addAiMessage(t('chat.searching'));
        setTimeout(() => {
            addAiMessage(t('chat.results_intro'));

            // Fetch Off-Market properties
            const offMarketProps = JSON.parse(localStorage.getItem('properties') || '[]')
                .filter(p => p.visibility === 'public');

            // Format them to match PropertyCard props
            const formattedOffMarket = offMarketProps.map(p => ({
                id: p.id,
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

            const allResults = [...formattedOffMarket, ...mockProperties];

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

    // --- SELLER HELPERS ---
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
                <LanguageToggle />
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
                    <ChatInput onSend={handleUserResponse} disabled={step === 12 || isTyping} />
                </div>
            </div>
        </div>
    );
};

export default ChatPage;
