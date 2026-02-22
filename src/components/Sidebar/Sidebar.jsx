import React, { useState } from 'react';
import { Menu, Plus, MessageSquare, Settings, Activity, HelpCircle } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isOpen, toggleSidebar }) => {
    const [extended, setExtended] = useState(true);

    return (
        <div className={`sidebar ${extended ? 'extended' : 'collapsed'}`}>
            <div className="sidebar-top">
                <div className="menu-icon" onClick={() => setExtended(!extended)}>
                    <Menu size={24} color="#e3e3e3" />
                </div>

                <div className="new-chat" onClick={() => console.log('New Chat')}>
                    <Plus size={20} color="#e3e3e3" />
                    {extended && <span>New chat</span>}
                </div>

                {extended && (
                    <div className="recent-chats">
                        <p className="recent-title">Recent</p>
                        <div className="recent-entry">
                            <MessageSquare size={18} />
                            <span>React component help...</span>
                        </div>
                        <div className="recent-entry">
                            <MessageSquare size={18} />
                            <span>Recipe for pasta...</span>
                        </div>
                    </div>
                )}
            </div>

            <div className="sidebar-bottom">
                <div className="bottom-item">
                    <HelpCircle size={20} />
                    {extended && <span>Help</span>}
                </div>
                <div className="bottom-item">
                    <Activity size={20} />
                    {extended && <span>Activity</span>}
                </div>
                <div className="bottom-item">
                    <Settings size={20} />
                    {extended && <span>Settings</span>}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
