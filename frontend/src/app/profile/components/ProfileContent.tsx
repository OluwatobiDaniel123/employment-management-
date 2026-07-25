'use client';
import React, { useState } from 'react';
import { User, Mail, Shield, Camera, Eye, EyeOff, Check } from 'lucide-react';
import { MOCK_USER } from '@/data/mockData';

export default function ProfileContent() {
  const [activeTab, setActiveTab] = useState<'profile' | 'password'>('profile');

  // Profile form state
  const [fullName, setFullName] = useState(MOCK_USER.fullName);
  const [email, setEmail] = useState(MOCK_USER.email);
  const [role] = useState(MOCK_USER.role);
  const [phone, setPhone] = useState('+1 (617) 432-8765');
  const [profileSaved, setProfileSaved] = useState(false);

  // Password form state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});
  const [passwordSaved, setPasswordSaved] = useState(false);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!currentPassword) errors.currentPassword = 'Current password is required.';
    if (!newPassword) errors.newPassword = 'New password is required.';
    else if (newPassword.length < 8) errors.newPassword = 'Password must be at least 8 characters.';
    if (!confirmPassword) errors.confirmPassword = 'Please confirm your new password.';
    else if (newPassword !== confirmPassword) errors.confirmPassword = 'Passwords do not match.';
    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors);
      return;
    }
    setPasswordErrors({});
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPasswordSaved(true);
    setTimeout(() => setPasswordSaved(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div>
        <h1 className="text-xl font-bold text-foreground">My Profile</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage your personal information and account security.
        </p>
      </div>

      {/* Avatar card */}
      <div className="bg-card border border-border rounded-xl p-6 flex items-center gap-5">
        <div className="relative flex-shrink-0">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-border">
            <img
              src={MOCK_USER.avatarUrl}
              alt={`${MOCK_USER.fullName} profile avatar`}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-sm hover:bg-primary/90 transition-colors"
            title="Change avatar"
          >
            <Camera size={12} />
          </button>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">{fullName}</p>
          <p className="text-xs text-muted-foreground">{email}</p>
          <span className="inline-flex items-center gap-1.5 mt-1.5 px-2.5 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
            <Shield size={10} />
            {role}
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-muted rounded-lg p-1 w-fit">
        {(['profile', 'password'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={[
              'px-4 py-1.5 rounded-md text-xs font-medium transition-all',
              activeTab === tab
                ? 'bg-card text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground',
            ].join(' ')}
          >
            {tab === 'profile' ? 'Edit Profile' : 'Change Password'}
          </button>
        ))}
      </div>

      {/* Profile form */}
      {activeTab === 'profile' && (
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-sm font-semibold text-foreground mb-5">Personal Information</h2>
          <form onSubmit={handleProfileSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-foreground mb-1.5">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">Role</label>
              <input
                type="text"
                value={role}
                disabled
                className="w-full px-3 py-2 rounded-lg border border-border bg-muted text-muted-foreground text-sm cursor-not-allowed"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Role is managed by your administrator.
              </p>
            </div>
            <div className="flex items-center justify-between pt-2">
              {profileSaved && (
                <span className="inline-flex items-center gap-1.5 text-sm text-success font-medium">
                  <Check size={14} /> Profile updated successfully
                </span>
              )}
              {!profileSaved && <span />}
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Password form */}
      {activeTab === 'password' && (
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="text-sm font-semibold text-foreground mb-1">Change Password</h2>
          <p className="text-xs text-muted-foreground mb-5">
            Use a strong password with at least 8 characters.
          </p>
          <form onSubmit={handlePasswordSave} className="space-y-4">
            {[
              {
                label: 'Current Password',
                value: currentPassword,
                setter: setCurrentPassword,
                show: showCurrent,
                toggle: () => setShowCurrent(!showCurrent),
                key: 'currentPassword',
              },
              {
                label: 'New Password',
                value: newPassword,
                setter: setNewPassword,
                show: showNew,
                toggle: () => setShowNew(!showNew),
                key: 'newPassword',
              },
              {
                label: 'Confirm New Password',
                value: confirmPassword,
                setter: setConfirmPassword,
                show: showConfirm,
                toggle: () => setShowConfirm(!showConfirm),
                key: 'confirmPassword',
              },
            ].map((field) => (
              <div key={field.key}>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  {field.label}
                </label>
                <div className="relative">
                  <input
                    type={field.show ? 'text' : 'password'}
                    value={field.value}
                    onChange={(e) => {
                      field.setter(e.target.value);
                      setPasswordErrors((prev) => ({ ...prev, [field.key]: '' }));
                    }}
                    className={[
                      'w-full px-3 pr-10 py-2 rounded-lg border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors',
                      passwordErrors[field.key] ? 'border-danger' : 'border-border',
                    ].join(' ')}
                  />
                  <button
                    type="button"
                    onClick={field.toggle}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {field.show ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
                {passwordErrors[field.key] && (
                  <p className="text-xs text-danger mt-1">{passwordErrors[field.key]}</p>
                )}
              </div>
            ))}
            <div className="flex items-center justify-between pt-2">
              {passwordSaved && (
                <span className="inline-flex items-center gap-1.5 text-sm text-success font-medium">
                  <Check size={14} /> Password changed successfully
                </span>
              )}
              {!passwordSaved && <span />}
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Update Password
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
