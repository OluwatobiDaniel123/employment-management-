'use client';
import React, { useState } from 'react';
import { Moon, Sun, Bell, BellOff, Shield, Trash2, Download, ChevronRight } from 'lucide-react';

interface ToggleProps {
  checked: boolean;
  onChange: (val: boolean) => void;
  label: string;
}

function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={[
        'relative inline-flex h-5 w-9 flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/30',
        checked ? 'bg-primary' : 'bg-muted-foreground/30',
      ].join(' ')}
    >
      <span
        className={[
          'pointer-events-none inline-block h-4 w-4 rounded-full bg-white shadow transform transition-transform duration-200',
          checked ? 'translate-x-4' : 'translate-x-0',
        ].join(' ')}
      />
    </button>
  );
}

interface SettingRowProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  control: React.ReactNode;
}

function SettingRow({ icon, title, description, control }: SettingRowProps) {
  return (
    <div className="flex items-center justify-between py-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 text-muted-foreground">
          {icon}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{title}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        </div>
      </div>
      <div className="flex-shrink-0 ml-4">{control}</div>
    </div>
  );
}

export default function SettingsContent() {
  // Appearance
  const [darkMode, setDarkMode] = useState(false);
  const [compactView, setCompactView] = useState(false);

  // Notifications
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [newEmployee, setNewEmployee] = useState(true);
  const [departmentChanges, setDepartmentChanges] = useState(false);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [systemAlerts, setSystemAlerts] = useState(true);

  // Account
  const [twoFactor, setTwoFactor] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState('30');

  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground">Settings</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Manage your preferences and account configuration.
          </p>
        </div>
        <button
          onClick={handleSave}
          className={[
            'px-4 py-2 rounded-lg text-xs font-medium transition-all',
            saved
              ? 'bg-success/10 text-success'
              : 'bg-primary text-primary-foreground hover:bg-primary/90',
          ].join(' ')}
        >
          {saved ? '✓ Saved' : 'Save Changes'}
        </button>
      </div>

      {/* Appearance */}
      <div className="bg-card border border-border rounded-xl px-5">
        <div className="py-4 border-b border-border">
          <h2 className="text-sm font-semibold text-foreground">Appearance</h2>
        </div>
        <div className="divide-y divide-border">
          <SettingRow
            icon={darkMode ? <Moon size={16} /> : <Sun size={16} />}
            title="Dark Mode"
            description="Switch between light and dark interface theme."
            control={<Toggle checked={darkMode} onChange={setDarkMode} label="Toggle dark mode" />}
          />
          <SettingRow
            icon={<ChevronRight size={16} />}
            title="Compact View"
            description="Reduce spacing in tables and lists for more data density."
            control={
              <Toggle checked={compactView} onChange={setCompactView} label="Toggle compact view" />
            }
          />
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-card border border-border rounded-xl px-5">
        <div className="py-4 border-b border-border">
          <h2 className="text-sm font-semibold text-foreground">Notification Preferences</h2>
        </div>
        <div className="divide-y divide-border">
          <SettingRow
            icon={emailNotifs ? <Bell size={16} /> : <BellOff size={16} />}
            title="Email Notifications"
            description="Receive notifications via email for important events."
            control={
              <Toggle
                checked={emailNotifs}
                onChange={setEmailNotifs}
                label="Toggle email notifications"
              />
            }
          />
          <SettingRow
            icon={<Bell size={16} />}
            title="New Employee Alerts"
            description="Get notified when a new employee is added to the system."
            control={
              <Toggle
                checked={newEmployee}
                onChange={setNewEmployee}
                label="Toggle new employee alerts"
              />
            }
          />
          <SettingRow
            icon={<Bell size={16} />}
            title="Department Changes"
            description="Receive updates when departments are created or modified."
            control={
              <Toggle
                checked={departmentChanges}
                onChange={setDepartmentChanges}
                label="Toggle department change alerts"
              />
            }
          />
          <SettingRow
            icon={<Bell size={16} />}
            title="Weekly Digest"
            description="A weekly summary of all activity in your organization."
            control={
              <Toggle
                checked={weeklyDigest}
                onChange={setWeeklyDigest}
                label="Toggle weekly digest"
              />
            }
          />
          <SettingRow
            icon={<Bell size={16} />}
            title="System Alerts"
            description="Critical system and security notifications."
            control={
              <Toggle
                checked={systemAlerts}
                onChange={setSystemAlerts}
                label="Toggle system alerts"
              />
            }
          />
        </div>
      </div>

      {/* Account Settings */}
      <div className="bg-card border border-border rounded-xl px-5">
        <div className="py-4 border-b border-border">
          <h2 className="text-sm font-semibold text-foreground">Account Settings</h2>
        </div>
        <div className="divide-y divide-border">
          <SettingRow
            icon={<Shield size={16} />}
            title="Two-Factor Authentication"
            description="Add an extra layer of security to your account."
            control={
              <Toggle
                checked={twoFactor}
                onChange={setTwoFactor}
                label="Toggle two-factor authentication"
              />
            }
          />
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 text-muted-foreground">
                <Shield size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Session Timeout</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Automatically log out after inactivity.
                </p>
              </div>
            </div>
            <select
              value={sessionTimeout}
              onChange={(e) => setSessionTimeout(e.target.value)}
              className="px-3 py-1.5 rounded-lg border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-colors"
            >
              <option value="15">15 minutes</option>
              <option value="30">30 minutes</option>
              <option value="60">1 hour</option>
              <option value="120">2 hours</option>
              <option value="0">Never</option>
            </select>
          </div>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0 text-muted-foreground">
                <Download size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Export Data</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Download all your employee and department data.
                </p>
              </div>
            </div>
            <button className="px-3 py-1.5 rounded-lg border border-border text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground transition-colors">
              Export CSV
            </button>
          </div>
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-danger/10 flex items-center justify-center flex-shrink-0 text-danger">
                <Trash2 size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">Delete Account</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Permanently remove your account and all data.
                </p>
              </div>
            </div>
            <button className="px-3 py-1.5 rounded-lg border border-danger/30 text-sm font-medium text-danger hover:bg-danger/10 transition-colors">
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
