import React, { useState } from 'react';
import { Lock, Mail, ArrowRight, ShieldCheck, CheckCircle2, Globe } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { UserRole } from '../types/pharmawood';
import { PharmawoodLogo } from './PharmawoodLogo';

export const AuthScreen: React.FC = () => {
  const { login, language, setLanguage, t } = useApp();
  const [mode, setMode] = useState<'login' | 'forgot' | 'reset'>('login');
  const [email, setEmail] = useState('m.gruber@pharmawood.example');
  const [password, setPassword] = useState('PharmawoodDemo2026!');
  const [role, setRole] = useState<UserRole>('Administrator');
  const [resetSent, setResetSent] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const rolePresets: { role: UserRole; email: string; desc: string }[] = [
    { role: 'Administrator', email: 'm.gruber@pharmawood.example', desc: 'Full workspace & agent control' },
    { role: 'Campaign Manager', email: 'c.hofer@pharmawood.example', desc: 'Discovery, campaigns & AI inbox' },
    { role: 'Compliance Reviewer', email: 'l.brenner@pharmawood.example', desc: 'EU country rules & suppression' },
    { role: 'Analyst', email: 'j.lindner@pharmawood.example', desc: 'Analytics, planning & exports' },
  ];

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter your demonstration email and password.');
      return;
    }
    setError('');
    login(email.trim(), role);
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setError('Enter your work email address.');
      return;
    }
    setError('');
    setResetSent(true);
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6 || newPassword !== confirmPassword) {
      setError('Passwords must match and contain at least 6 characters.');
      return;
    }
    setError('');
    setPassword(newPassword);
    setMode('login');
    setResetSent(false);
  };

  return (
    <div className="min-h-screen bg-[#EDF3F1] flex flex-col lg:flex-row">
      {/* Left Architectural Brand Column */}
      <div className="lg:w-[48%] relative bg-[#2C5058] text-white flex flex-col justify-between p-8 lg:p-12 overflow-hidden">
        <img
          src="/src/assets/images/pharmawood_auth_hero_1795953467920.jpg"
          alt="Modern European pharmacy apothecary interior"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1D373D] via-[#2C5058]/80 to-[#1D373D]/85" />

        <div className="relative z-10 flex items-center justify-between">
          <PharmawoodLogo variant="light" />
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'de' : 'en')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/15 text-xs font-medium text-white border border-white/15 transition-colors whitespace-nowrap shrink-0"
          >
            <Globe className="w-3.5 h-3.5 text-[#CBAA60]" />
            <span>{language === 'en' ? 'EN / DE' : 'DE / EN'}</span>
          </button>
        </div>

        <div className="relative z-10 my-12 lg:my-0 max-w-lg">
          <p className="text-xs font-medium tracking-wide text-[#CBAA60] mb-3">
            Vienna, Austria · European B2B Pharmacy Marketplace
          </p>
          <h1 className="font-serif text-3xl lg:text-[40px] font-semibold leading-tight text-white [text-wrap:balance]">
            Intelligent Pharmacy Discovery, Compliant Outreach &amp; Partner Onboarding
          </h1>
          <p className="mt-4 text-sm lg:text-[15px] text-[#D5E4DF] leading-relaxed">
            Connect licensed pharmacies across 27 European Union markets to resolve medicine supply shortages and balance available inventory safely.
          </p>

          <div className="mt-8 pt-6 border-t border-white/15 grid grid-cols-3 gap-6">
            <div>
              <p className="font-mono text-2xl font-semibold text-white tabular-nums">27</p>
              <p className="text-xs text-[#D5E4DF]/80 mt-0.5">EU Markets Modeled</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-[#CBAA60] tabular-nums">12</p>
              <p className="text-xs text-[#D5E4DF]/80 mt-0.5">Specialized AI Agents</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white tabular-nums">AT · DE</p>
              <p className="text-xs text-[#D5E4DF]/80 mt-0.5">Priority DACH Rollout</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-2 text-xs text-[#D5E4DF]/85">
          <ShieldCheck className="w-4 h-4 text-[#CBAA60] shrink-0" />
          <span>{t.auth.demoNotice}</span>
        </div>
      </div>

      {/* Right Authentication Form Panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
        <div className="w-full max-w-md bg-white border border-[#DEE7E4] rounded-xl p-8 shadow-sm">
          <div className="mb-6">
            <p className="text-xs font-medium text-[#647B80] mb-1">
              {t.demoModeBadge} · Frontend Simulation
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#243A40]">
              {mode === 'login' ? t.auth.title : mode === 'forgot' ? t.auth.forgotPassword : t.auth.resetPassword}
            </h2>
            <p className="text-[13px] text-[#647B80] mt-1">
              {mode === 'login'
                ? t.auth.subtitle
                : mode === 'forgot'
                ? 'Simulate sending a password recovery link to your demonstration address.'
                : 'Set a new demonstration password for your workspace session.'}
            </p>
          </div>

          {error && (
            <div className="mb-4 px-3.5 py-2.5 rounded-lg bg-[#C85858]/10 border border-[#C85858]/25 text-xs text-[#C85858] font-medium">
              {error}
            </div>
          )}

          {mode === 'login' && (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#243A40] mb-1.5">
                  {t.auth.roleLabel}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {rolePresets.map((preset) => (
                    <button
                      key={preset.role}
                      type="button"
                      onClick={() => {
                        setRole(preset.role);
                        setEmail(preset.email);
                      }}
                      className={`text-left p-2.5 rounded-lg border text-xs transition-colors ${
                        role === preset.role
                          ? 'bg-[#EDF3F1] border-[#2C5058] text-[#243A40]'
                          : 'bg-white border-[#DEE7E4] text-[#647B80] hover:border-[#466B73]'
                      }`}
                    >
                      <div className="font-semibold text-[#243A40] truncate">{preset.role}</div>
                      <div className="text-[11px] text-[#647B80] truncate mt-0.5">{preset.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#243A40] mb-1.5" htmlFor="login-email">
                  {t.auth.emailLabel}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#647B80] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#DEE7E4] rounded-lg focus:outline-none focus:border-[#2C5058] text-[#243A40]"
                    placeholder="name@pharmawood.example"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-medium text-[#243A40]" htmlFor="login-pass">
                    {t.auth.passwordLabel}
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setError('');
                      setMode('forgot');
                    }}
                    className="text-xs font-medium text-[#2C5058] hover:underline"
                  >
                    {t.auth.forgotPassword}
                  </button>
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#647B80] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="login-pass"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 text-sm border border-[#DEE7E4] rounded-lg focus:outline-none focus:border-[#2C5058] text-[#243A40]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-2.5 px-4 bg-[#2C5058] hover:bg-[#234148] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 transition-colors"
              >
                <span>{t.auth.signIn}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {mode === 'forgot' && (
            <form onSubmit={handleForgot} className="space-y-4">
              {resetSent ? (
                <div className="p-4 rounded-lg bg-[#27866D]/10 border border-[#27866D]/25 text-xs text-[#243A40] space-y-2">
                  <div className="flex items-center gap-2 font-semibold text-[#27866D]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Simulated Reset Link Prepared</span>
                  </div>
                  <p className="text-[#647B80]">
                    In a live environment, a recovery link would be sent to <span className="font-mono">{email}</span>. Proceed directly to set a demonstration password.
                  </p>
                  <button
                    type="button"
                    onClick={() => setMode('reset')}
                    className="mt-2 px-3 py-1.5 bg-[#2C5058] text-white rounded-md font-medium text-xs"
                  >
                    Open Reset Password Screen
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-medium text-[#243A40] mb-1.5">
                      {t.auth.emailLabel}
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-[#DEE7E4] rounded-lg focus:outline-none focus:border-[#2C5058]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 bg-[#2C5058] hover:bg-[#234148] text-white text-sm font-semibold rounded-lg transition-colors"
                  >
                    Send Simulated Reset Link
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => {
                  setResetSent(false);
                  setMode('login');
                }}
                className="w-full text-xs text-[#647B80] hover:text-[#243A40] font-medium pt-1"
              >
                {t.auth.backToLogin}
              </button>
            </form>
          )}

          {mode === 'reset' && (
            <form onSubmit={handleReset} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#243A40] mb-1.5">New Password</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DEE7E4] rounded-lg focus:outline-none focus:border-[#2C5058]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#243A40] mb-1.5">Confirm Password</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-3 py-2 text-sm border border-[#DEE7E4] rounded-lg focus:outline-none focus:border-[#2C5058]"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 bg-[#2C5058] hover:bg-[#234148] text-white text-sm font-semibold rounded-lg transition-colors"
              >
                Save &amp; Return to Login
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
