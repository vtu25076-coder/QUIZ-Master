import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, Mail, Award, Edit3, Save, CheckCircle } from 'lucide-react';

const Profile = () => {
    const { user, updateProfile } = useAuth();
    const [name, setName] = useState(user?.fullName || '');
    const [isEditing, setIsEditing] = useState(false);
    const [saving, setSaving] = useState(false);

    const badges = [
        { id: 'first_quiz', name: 'First Blood', icon: '🔥', desc: 'Completed your first quiz' },
        { id: 'perfect_score', name: 'Centurion', icon: '🎯', desc: 'Achieved a perfect 100%' },
        { id: 'quiz_master', name: 'Quiz Master', icon: '👑', desc: 'Earned over 200 total points' }
    ];

    const handleSave = async () => {
        setSaving(true);
        await updateProfile({ fullName: name });
        setSaving(false);
        setIsEditing(false);
    };

    return (
        <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <header style={{ marginBottom: '3rem' }}>
                <h1>User <span style={{ color: 'var(--primary)' }}>Profile</span></h1>
                <p style={{ color: 'var(--text-muted)' }}>Manage your personal information and achievements.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                <section className="glass-card" style={{ padding: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                        <div style={{
                            width: '100px',
                            height: '100px',
                            borderRadius: '50%',
                            background: 'var(--primary-gradient)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '2.5rem',
                            color: 'white',
                            boxShadow: '0 0 30px var(--primary-low-op)'
                        }}>
                            {user?.fullName?.[0]?.toUpperCase() || 'U'}
                        </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="form-group">
                            <label><User size={16} inline /> Full Name</label>
                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    disabled={!isEditing}
                                    style={{ borderColor: isEditing ? 'var(--primary)' : 'var(--border)' }}
                                />
                                {isEditing ? (
                                    <button onClick={handleSave} className="btn-primary" style={{ padding: '0.6rem' }} disabled={saving}>
                                        <Save size={20} />
                                    </button>
                                ) : (
                                    <button onClick={() => setIsEditing(true)} className="btn-outline" style={{ padding: '0.6rem' }}>
                                        <Edit3 size={20} />
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="form-group">
                            <label><Mail size={16} inline /> Email Address</label>
                            <input type="text" value={user?.email} disabled />
                        </div>
                    </div>
                </section>

                <section className="achievements">
                    <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Award color="var(--primary)" /> Achievements
                    </h2>
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {badges.map(badge => {
                            const earned = user?.badges?.includes(badge.id);
                            return (
                                <div key={badge.id} className="glass-card" style={{
                                    padding: '1rem 1.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '1rem',
                                    opacity: earned ? 1 : 0.4,
                                    filter: earned ? 'none' : 'grayscale(1)',
                                    border: earned ? '1px solid var(--primary-low-op)' : '1px solid var(--border)'
                                }}>
                                    <span style={{ fontSize: '2rem' }}>{badge.icon}</span>
                                    <div>
                                        <h4 style={{ margin: 0, color: earned ? 'var(--text)' : 'var(--text-muted)' }}>{badge.name}</h4>
                                        <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{badge.desc}</p>
                                    </div>
                                    {earned && <CheckCircle size={18} color="var(--success)" style={{ marginLeft: 'auto' }} />}
                                </div>
                            );
                        })}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Profile;
