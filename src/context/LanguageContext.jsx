import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const translations = {
    en: {
        landing: {
            title: "Next Gen AI Real Estate Agent",
            subtitle: "Your intelligent partner for buying and selling property in New Zealand.",
            cta: "Start Consultation",
            agentAccess: "Agent Login"
        },
        chat: {
            placeholder: "Type your message...",
            welcome: "Hello! I'm your AI Real Estate Assistant. Are you looking to buy or sell a property today?",
            role_buyer: "I want to buy",
            role_seller: "I want to sell",
            ask_location: "Great! As a buyer, which area in New Zealand are you interested in?",
            ask_budget: "Got it. What is your approximate budget?",
            ask_bedrooms: "How many bedrooms do you need?",
            ask_bathrooms: "How many bathrooms?",
            ask_land: "Do you have a preference for land area (e.g., full section, cross-lease)?",
            suggestions_intro: "I noticed you didn't mention a few common factors. Would you like to consider these?",
            suggestion_seaview: "Sea View",
            suggestion_flood: "Flood Zone Check",
            suggestion_plaster: "Avoid Plaster Cladding",
            summary_title: "Here is a summary of your requirements:",
            confirm_btn: "Confirm & Search",
            modify_btn: "Modify",
            searching: "Searching for properties matching your criteria...",
            results_intro: "Based on your requirements, here are some top matches from TradeMe and RealEstate.co.nz:",
            ask_subscription: "Would you like to subscribe to new listing alerts matching your criteria?",
            ask_email: "Please enter your email address:",
            ask_frequency: "How often would you like to receive updates?",
            freq_instant: "Instant",
            freq_daily: "Daily",
            freq_weekly: "Weekly",
            ask_openhome: "Would you like to arrange an Open Home tour for these properties this weekend?",
            ask_select_properties: "Please select the properties you'd like to visit (click to select):",
            generate_route: "Generating optimized route...",
            route_ready: "Your Open Home route is ready! Click below to view on Google Maps:",
            view_map: "View Route on Google Maps",
            // Seller Flow
            ask_address: "To provide an accurate valuation, please enter the property address:",
            generating_cma: "Generating Comparative Market Analysis (CMA) Report...",
            cma_ready: "Your CMA Report is ready. Please review the details below.",
            ask_satisfaction: "Are you satisfied with this valuation range?",
            ask_feedback: "We value your input. Why do you feel the valuation is inaccurate?",
            regenerating: "Regenerating report based on your feedback...",
            ask_agent_pref: "Would you like a recommended agent to help you sell? What matters most to you?",
            pref_sales: "High Sales Volume",
            pref_rating: "Top Rated / Reputation",
            pref_network: "Wide Network / Traffic",
            agent_recommendation: "Based on your preference, here is our top recommended agent:",
            pref_network: "Wide Network / Traffic",
            agent_recommendation: "Based on your preference, here is our top recommended agent:",
            ask_sms: "Would you like to send a text message to this agent directly?",
            sms_template_intro: "Here is a draft message for you:",
            sms_template: "Hi [Agent Name], I'm interested in selling my property at [Address]. Please contact me.",
            send_sms: "Send SMS",
            edit_sms: "Modify Message",
            confirm_sms: "Confirm & Send",
            cancel_edit: "Cancel",
            sms_content_label: "Message Content:",
            sms_sent: "Message sent successfully! The agent will contact you shortly.",
            // CMA Component
            cma: {
                title: "Comparative Market Analysis",
                valuation_overview: "Valuation Overview",
                sold_nearby: "Sold Nearby (Comparables)",
                active_listings: "Active Competitors",
                market_stats: "Market Statistics",
                insights: "Market Insights",
                avg_days: "Avg Days to Sell",
                clearance_rate: "Auction Clearance Rate",
                price_trend: "Price Trend",
                download_pdf: "Download PDF Report"
            }
        },
        dashboard: {
            title: "Agent Dashboard",
            clients: "Active Clients",
            persona: "Client Persona",
            clients: "Active Clients",
            properties: "Off-Market Properties",
            persona: "Client Persona",
            plan: "Action Plan",
            add_property: "Add Property",
            prop_address: "Property Address",
            fetch_info: "Auto-Fetch Info",
            valuation: "Agent Valuation",
            reason: "Reason for Selling",
            listing_plan: "Listing Plan",
            visibility: "Visibility",
            public: "Public (Matches Buyers)",
            private: "Private (Hidden)",
            save_prop: "Save Property",
            edit_prop: "Edit Property",
            basic_info: "Basic Information",
            bedrooms: "Bedrooms",
            bathrooms: "Bathrooms",
            floor_area: "Floor Area (m²)",
            land_area: "Land Area (m²)",
            status: "Listing Status",
            status_opts: {
                inactive: "Inactive",
                off_market: "Off Market",
                active: "Active",
                under_contract: "Under Contract",
                unconditional: "Unconditional",
                settled: "Settled",
                withdraw: "Withdrawn"
            }
        }
    },
    cn: {
        landing: {
            title: "新西兰下一代 AI 房产经纪人",
            subtitle: "您在新西兰买卖房产的智能合作伙伴。",
            cta: "开始咨询",
            agentAccess: "经纪人登录"
        },
        chat: {
            placeholder: "输入您的消息...",
            welcome: "您好！我是您的 AI 房产助手。请问您今天是想买房还是卖房？",
            role_buyer: "我想买房",
            role_seller: "我想卖房",
            ask_location: "太好了！作为买家，您对新西兰哪个地区感兴趣？",
            ask_budget: "明白了。您的预算大约是多少？",
            ask_bedrooms: "您需要几间卧室？",
            ask_bathrooms: "几间卫浴？",
            ask_land: "您对土地面积有要求吗（例如：独栋全地，半幅地）？",
            suggestions_intro: "我注意到您没有提到一些常见因素。是否要考虑这些？",
            suggestion_seaview: "海景",
            suggestion_flood: "检查淹水区",
            suggestion_plaster: "避开 Plaster 外墙",
            summary_title: "这是您的需求清单总结：",
            confirm_btn: "确认并搜索",
            modify_btn: "修改",
            searching: "正在为您搜索符合条件的房源...",
            results_intro: "根据您的需求，以下是为您匹配的 TradeMe 和 RealEstate.co.nz 精选房源：",
            ask_subscription: "您是否需要订阅符合条件的新房源提醒？",
            ask_email: "请输入您的邮箱地址：",
            ask_frequency: "您希望多久收到一次更新？",
            freq_instant: "即时",
            freq_daily: "每天",
            freq_weekly: "每周",
            ask_openhome: "您是否需要安排周末参观这些房源 (Open Home)？",
            ask_select_properties: "请选择您想参观的房源（点击选择）：",
            generate_route: "正在为您生成最优路线...",
            route_ready: "您的看房路线已准备好！点击下方在 Google Maps 中查看：",
            view_map: "在 Google Maps 查看路线",
            // Seller Flow
            ask_address: "为了提供准确的估价，请输入房产地址：",
            generating_cma: "正在生成市场对比分析 (CMA) 报告...",
            cma_ready: "您的 CMA 报告已生成。请查看以下详情。",
            ask_satisfaction: "您对这个估价范围满意吗？",
            ask_feedback: "我们需要您的反馈。您为什么觉得估价不准确？",
            regenerating: "正在根据您的反馈重新生成报告...",
            ask_agent_pref: "您需要推荐一位经纪人帮您出售吗？您最看重什么？",
            pref_sales: "高销量",
            pref_rating: "好口碑/高评分",
            pref_network: "广阔人脉/自带流量",
            agent_recommendation: "根据您的偏好，这是我们为您推荐的最佳经纪人：",
            pref_network: "广阔人脉/自带流量",
            agent_recommendation: "根据您的偏好，这是我们为您推荐的最佳经纪人：",
            ask_sms: "您想直接给这位经纪人发短信吗？",
            sms_template_intro: "这是为您准备的短信模版：",
            sms_template: "你好 [Agent Name]，我想出售位于 [Address] 的房产，请联系我。",
            send_sms: "发送短信",
            edit_sms: "修改短信",
            confirm_sms: "确认并发送",
            cancel_edit: "取消",
            sms_content_label: "短信内容：",
            sms_sent: "短信已发送！经纪人会很快联系您。",
            // CMA Component
            cma: {
                title: "市场对比分析报告",
                valuation_overview: "估价总览",
                sold_nearby: "周边成交 (对比房源)",
                active_listings: "在售竞品",
                market_stats: "市场统计数据",
                insights: "市场洞察",
                avg_days: "平均售出天数",
                clearance_rate: "拍卖清盘率",
                price_trend: "价格趋势",
                download_pdf: "下载 PDF 报告"
            }
        },
        dashboard: {
            title: "经纪人仪表盘",
            clients: "活跃客户",
            persona: "客户画像",
            clients: "活跃客户",
            properties: "暗盘管理",
            persona: "客户画像",
            plan: "行动方案",
            add_property: "添加房源",
            prop_address: "房源地址",
            fetch_info: "自动获取信息",
            valuation: "经纪人估价",
            reason: "卖房原因",
            listing_plan: "上市计划",
            visibility: "可见性",
            public: "公开 (匹配买家)",
            private: "私密 (隐藏)",
            save_prop: "保存房源",
            edit_prop: "编辑房源",
            basic_info: "基本信息",
            bedrooms: "卧室数量",
            bathrooms: "浴室数量",
            floor_area: "建筑面积 (m²)",
            land_area: "土地面积 (m²)",
            status: "上市状态",
            status_opts: {
                inactive: "未激活",
                off_market: "暗盘",
                active: "在售",
                under_contract: "合同中",
                unconditional: "无条件",
                settled: "已交割",
                withdraw: "已撤回"
            }
        }
    }
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguage] = useState('en'); // 'en' or 'cn'

    const t = (path) => {
        const keys = path.split('.');
        let current = translations[language];
        for (let key of keys) {
            if (current[key] === undefined) return path;
            current = current[key];
        }
        return current;
    };

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => useContext(LanguageContext);
