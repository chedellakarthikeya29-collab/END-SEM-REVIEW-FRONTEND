import React, { useEffect, useState } from 'react';
import { chatAPI } from '../../services/api.js';

const GROUPS = ['Mathematics Project', 'Physics Lab', 'Computer Science'];

export default function GroupChat() {
    const [activeGroup, setActiveGroup] = useState(GROUPS[0]);
    const [messages, setMessages] = useState([]);
    const [inputMsg, setInputMsg] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadMessages(activeGroup);
    }, [activeGroup]);

    async function loadMessages(group) {
        setLoading(true);
        try {
            const res = await chatAPI.getMessages(group);
            setMessages(res.data || []);
        } catch {
            setMessages([]);
        } finally {
            setLoading(false);
        }
    }

    function handleSend() {
        if (!inputMsg.trim()) return;
        // In a real app this would use WebSocket; for now show locally
        setMessages(prev => [...prev, {
            id: Date.now(),
            senderName: 'You',
            message: inputMsg,
            timestamp: new Date().toISOString(),
        }]);
        setInputMsg('');
    }

    return (
        <div className="content-section active" id="group-chat">
            <h2 className="section-title">Group Chat</h2>
            <div className="info-card">
                <div className="chat-container">
                    <div className="chat-sidebar">
                        <div className="chat-header">Groups</div>
                        {GROUPS.map(g => (
                            <div
                                key={g}
                                className={`menu-item ${activeGroup === g ? 'active' : ''}`}
                                style={{ color: 'var(--dark)', borderLeft: activeGroup === g ? '4px solid var(--accent)' : 'none' }}
                                onClick={() => setActiveGroup(g)}
                            >
                                <i className="fas fa-users"></i> {g}
                            </div>
                        ))}
                    </div>
                    <div className="chat-main">
                        <div className="chat-header">{activeGroup} Group</div>
                        <div className="chat-messages">
                            {loading ? (
                                <p>Loading messages...</p>
                            ) : messages.length === 0 ? (
                                <p style={{ padding: 10, color: '#888' }}>No messages yet. Start the conversation!</p>
                            ) : (
                                messages.map(m => (
                                    <div key={m.id} className={`message ${m.senderName === 'You' ? 'message-sent' : 'message-received'}`}>
                                        <strong>{m.senderName}:</strong> {m.message}
                                    </div>
                                ))
                            )}
                        </div>
                        <div className="chat-input">
                            <input
                                type="text"
                                placeholder="Type your message..."
                                value={inputMsg}
                                onChange={e => setInputMsg(e.target.value)}
                                onKeyDown={e => e.key === 'Enter' && handleSend()}
                            />
                            <button onClick={handleSend}>
                                <i className="fas fa-paper-plane"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
