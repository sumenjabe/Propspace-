import React, { useState, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user, updateProfile } = useContext(AuthContext);

  // Tab State
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' or 'security'

  // Profile Details State
  const [username, setUsername] = useState(user?.username || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileMessage, setProfileMessage] = useState({ type: '', text: '' });

  // Security Password State
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [securityLoading, setSecurityLoading] = useState(false);
  const [securityMessage, setSecurityMessage] = useState({ type: '', text: '' });

  const defaultAvatar = 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&h=150';

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileMessage({ type: '', text: '' });

    if (!username.trim()) {
      setProfileMessage({ type: 'error', text: 'Username cannot be blank.' });
      return;
    }

    setProfileLoading(true);
    const result = await updateProfile({ username, phone, avatar });
    setProfileLoading(false);

    if (result.success) {
      setProfileMessage({ type: 'success', text: 'Profile updated successfully.' });
    } else {
      setProfileMessage({ type: 'error', text: result.error });
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setSecurityMessage({ type: '', text: '' });

    if (!oldPassword || !newPassword || !confirmPassword) {
      setSecurityMessage({ type: 'error', text: 'All fields are required.' });
      return;
    }

    if (newPassword.length < 6) {
      setSecurityMessage({ type: 'error', text: 'New password must be at least 6 characters.' });
      return;
    }

    if (newPassword !== confirmPassword) {
      setSecurityMessage({ type: 'error', text: 'New passwords do not match.' });
      return;
    }

    setSecurityLoading(true);
    try {
      const { data } = await api.put('/auth/change-password', { oldPassword, newPassword });
      setSecurityMessage({ type: 'success', text: data.message || 'Password changed successfully.' });
      // Reset inputs
      setOldPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      console.error(error);
      const message = error.response?.data?.message || 'Failed to change password. Please verify current password.';
      setSecurityMessage({ type: 'error', text: message });
    } finally {
      setSecurityLoading(false);
    }
  };

  return (
    <div className="container animate-fade-in" style={{ paddingBottom: '60px', marginTop: '40px' }}>
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '2rem', marginBottom: '8px' }}>Account Settings</h1>
        <p style={{ marginBottom: '32px' }}>Update your personal settings and password security metrics</p>

        <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '32px', alignItems: 'start' }}>
          {/* Navigation Sidebar */}
          <div className="glass" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button
              onClick={() => setActiveTab('profile')}
              className={`btn ${activeTab === 'profile' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ justifyContent: 'flex-start', padding: '12px' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              Personal Info
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`btn ${activeTab === 'security' ? 'btn-primary' : 'btn-secondary'}`}
              style={{ justifyContent: 'flex-start', padding: '12px' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              Security
            </button>
          </div>

          {/* Content Area */}
          <div className="glass" style={{ padding: '32px' }}>
            {activeTab === 'profile' ? (
              <div>
                <h2 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Personal Profile</h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '28px' }}>
                  <img
                    src={avatar || defaultAvatar}
                    alt={username}
                    className="avatar-large"
                    onError={(e) => { e.target.src = defaultAvatar; }}
                  />
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Avatar Preview</span>
                </div>

                {profileMessage.text && (
                  <div className={`alert ${profileMessage.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                    {profileMessage.type === 'success' ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    )}
                    {profileMessage.text}
                  </div>
                )}

                <form onSubmit={handleProfileSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label">Registered Email</label>
                    <input
                      type="text"
                      className="input btn-disabled"
                      value={user?.email || ''}
                      disabled
                      style={{ cursor: 'not-allowed', opacity: 0.6 }}
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label">Profile Username *</label>
                    <input
                      type="text"
                      className="input"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label">Contact Phone Number</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="e.g. +1 555-0199"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label">Avatar Link URL</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="https://images.unsplash.com/...avatar.jpg"
                      value={avatar}
                      onChange={(e) => setAvatar(e.target.value)}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '8px' }} disabled={profileLoading}>
                    {profileLoading ? <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }}></div> : 'Save Profile Details'}
                  </button>
                </form>
              </div>
            ) : (
              <div>
                <h2 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Security Settings</h2>
                <p style={{ fontSize: '0.9rem', marginBottom: '24px' }}>Verify your current password to secure your account credentials update.</p>

                {securityMessage.text && (
                  <div className={`alert ${securityMessage.type === 'success' ? 'alert-success' : 'alert-error'}`}>
                    {securityMessage.type === 'success' ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                    ) : (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                    )}
                    {securityMessage.text}
                  </div>
                )}

                <form onSubmit={handlePasswordSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label">Current Password *</label>
                    <input
                      type="password"
                      className="input"
                      placeholder="••••••••"
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label">New Password *</label>
                    <input
                      type="password"
                      className="input"
                      placeholder="••••••••"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="label">Confirm New Password *</label>
                    <input
                      type="password"
                      className="input"
                      placeholder="••••••••"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '8px' }} disabled={securityLoading}>
                    {securityLoading ? <div className="spinner" style={{ width: '18px', height: '18px', borderWidth: '2px' }}></div> : 'Change Password'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
