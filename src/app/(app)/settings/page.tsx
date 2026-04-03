import { Settings, User, Bell, Key, Palette, Globe, Shield } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="section-title flex items-center gap-2">
          <Settings className="w-5 h-5 text-brand-400" /> Settings
        </h1>
        <p className="section-subtitle">Manage your account and platform preferences.</p>
      </div>

      {/* Profile */}
      <div className="card space-y-5">
        <h2 className="font-semibold text-white flex items-center gap-2">
          <User className="w-4 h-4 text-brand-400" /> Profile
        </h2>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-brand-400 to-purple-500 flex items-center justify-center text-2xl font-bold text-white">
            JD
          </div>
          <button className="btn-secondary text-sm">Change Avatar</button>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { label: 'First Name', placeholder: 'Jane', type: 'text' },
            { label: 'Last Name',  placeholder: 'Doe',  type: 'text' },
            { label: 'Email',      placeholder: 'jane@example.com', type: 'email' },
            { label: 'Company',    placeholder: 'Acme Inc.',         type: 'text' },
          ].map(({ label, placeholder, type }) => (
            <div key={label}>
              <label className="label">{label}</label>
              <input className="input" type={type} defaultValue={placeholder} />
            </div>
          ))}
        </div>
        <div>
          <label className="label">Bio</label>
          <textarea className="input min-h-[80px] resize-none" defaultValue="Founder & CEO at SocialAI. Building the future of content creation." />
        </div>
        <button className="btn-primary w-32">Save Changes</button>
      </div>

      {/* Brand Voice */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-white flex items-center gap-2">
          <Palette className="w-4 h-4 text-brand-400" /> Brand Voice
        </h2>
        <p className="text-sm text-slate-400">Define your brand&apos;s personality. AI will use this context every time it generates content.</p>
        <div>
          <label className="label">Brand Name</label>
          <input className="input" defaultValue="SocialAI" />
        </div>
        <div>
          <label className="label">Brand Description</label>
          <textarea className="input min-h-[80px] resize-none" defaultValue="AI-powered social media platform helping creators and brands grow across Instagram, LinkedIn, Twitter/X, and TikTok." />
        </div>
        <div>
          <label className="label">Default Tone</label>
          <select className="input">
            <option>Professional</option>
            <option>Casual</option>
            <option>Inspirational</option>
            <option>Educational</option>
            <option>Promotional</option>
          </select>
        </div>
        <div>
          <label className="label">Keywords to always include</label>
          <input className="input" placeholder="AI, growth, social, content..." />
        </div>
        <div>
          <label className="label">Keywords to avoid</label>
          <input className="input" placeholder="synergy, leverage, disrupt..." />
        </div>
        <button className="btn-primary w-40">Save Brand Voice</button>
      </div>

      {/* Connected Platforms */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-white flex items-center gap-2">
          <Globe className="w-4 h-4 text-brand-400" /> Connected Platforms
        </h2>
        <p className="text-sm text-slate-400">Connect your accounts to enable direct publishing and analytics.</p>
        <div className="space-y-3">
          {[
            { icon: '📸', name: 'Instagram',  handle: '@your_brand',  connected: true  },
            { icon: '💼', name: 'LinkedIn',   handle: 'Your Brand',   connected: true  },
            { icon: '🐦', name: 'Twitter/X',  handle: '@yourbrand',   connected: false },
            { icon: '🎵', name: 'TikTok',     handle: '@your_brand',  connected: false },
          ].map(({ icon, name, handle, connected }) => (
            <div key={name} className="flex items-center justify-between p-4 glass rounded-xl">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{icon}</span>
                <div>
                  <div className="text-sm font-medium text-white">{name}</div>
                  <div className="text-xs text-slate-500">{connected ? handle : 'Not connected'}</div>
                </div>
              </div>
              <button className={connected ? 'btn-secondary text-xs !py-1.5' : 'btn-primary text-xs !py-1.5'}>
                {connected ? 'Disconnect' : 'Connect'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* API Key */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-white flex items-center gap-2">
          <Key className="w-4 h-4 text-brand-400" /> OpenAI API Key
        </h2>
        <p className="text-sm text-slate-400">
          Bring your own OpenAI key for unlimited generations on Pro/Agency plans.
        </p>
        <div>
          <label className="label">API Key</label>
          <input className="input font-mono text-sm" type="password" placeholder="sk-..." defaultValue="sk-proj-****************************" />
        </div>
        <button className="btn-primary w-32">Save Key</button>
      </div>

      {/* Notifications */}
      <div className="card space-y-4">
        <h2 className="font-semibold text-white flex items-center gap-2">
          <Bell className="w-4 h-4 text-brand-400" /> Notifications
        </h2>
        <div className="space-y-3">
          {[
            { label: 'Post published successfully',    defaultOn: true },
            { label: 'Post failed to publish',        defaultOn: true },
            { label: 'Weekly analytics report',       defaultOn: true },
            { label: 'New feature announcements',     defaultOn: false },
            { label: 'AI generation complete',        defaultOn: false },
          ].map(({ label, defaultOn }) => (
            <div key={label} className="flex items-center justify-between">
              <span className="text-sm text-slate-300">{label}</span>
              <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${defaultOn ? 'bg-brand-500' : 'bg-slate-700'}`}>
                <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${defaultOn ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Danger zone */}
      <div className="card border-red-500/20 space-y-4">
        <h2 className="font-semibold text-red-400 flex items-center gap-2">
          <Shield className="w-4 h-4" /> Danger Zone
        </h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-white">Delete all scheduled posts</div>
              <div className="text-xs text-slate-500">This cannot be undone.</div>
            </div>
            <button className="px-4 py-2 rounded-xl border border-red-500/30 text-red-400 text-sm hover:bg-red-500/10 transition-colors">
              Delete
            </button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-white">Delete account</div>
              <div className="text-xs text-slate-500">Permanently removes all data.</div>
            </div>
            <button className="px-4 py-2 rounded-xl border border-red-500/30 text-red-400 text-sm hover:bg-red-500/10 transition-colors">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
