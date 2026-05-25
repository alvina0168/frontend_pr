import { useState } from 'react';
import {
  GitPullRequest, Cpu, Bell, Shield, Check, RefreshCw, Circle,
  MessageSquare, Mail, Globe, Key,
} from 'lucide-react';

const card = (extra = {}) => ({
  background: '#ffffff', border: '1px solid #d0d7de', borderRadius: 12,
  boxShadow: '0 1px 3px rgba(31,35,40,0.06)', ...extra,
});

function Section({ icon: Icon, title, color = '#0969da', children }) {
  return (
    <div style={{ ...card({ marginBottom: 20 }) }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '16px 24px', borderBottom: '1px solid #eaeef2',
      }}>
        <div style={{ background: `${color}12`, border: `1px solid ${color}20`, borderRadius: 8, padding: 7 }}>
          <Icon size={17} color={color} />
        </div>
        <span style={{ fontSize: 15, fontWeight: 600, color: '#1f2328' }}>{title}</span>
      </div>
      <div style={{ padding: '20px 24px' }}>{children}</div>
    </div>
  );
}

function Toggle({ value, onChange }) {
  return (
    <div onClick={() => onChange(!value)} style={{
      width: 44, height: 24, borderRadius: 12, cursor: 'pointer',
      background: value ? '#1a7f37' : '#d0d7de', transition: 'background 0.2s',
      position: 'relative', flexShrink: 0,
    }}>
      <div style={{
        position: 'absolute', top: 3, left: value ? 23 : 3,
        width: 18, height: 18, borderRadius: '50%', background: '#fff',
        transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
      }} />
    </div>
  );
}

function Field({ label, value, onChange, type = 'text', mono, note }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display: 'block', fontSize: 13, color: '#1f2328', marginBottom: 6, fontWeight: 500 }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        style={{
          width: '100%', background: '#f6f8fa', border: '1px solid #d0d7de', borderRadius: 8,
          padding: '9px 12px', color: '#1f2328', fontSize: 13, outline: 'none',
          fontFamily: mono ? 'ui-monospace, Consolas, monospace' : 'inherit',
        }}
      />
      {note && <div style={{ fontSize: 11, color: '#656d76', marginTop: 4 }}>{note}</div>}
    </div>
  );
}

export default function Settings() {
  const [ghRepo, setGhRepo] = useState('acme/payments-service');
  const [ghToken, setGhToken] = useState('ghp_••••••••••••••••••••••');
  const [webhookSecret, setWebhookSecret] = useState('whsec_••••••••••••••••');
  const [aiModel, setAiModel] = useState('gpt-4.1');
  const [maxTokens, setMaxTokens] = useState('4096');
  const [slackEnabled, setSlackEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [prCommentEnabled, setPrCommentEnabled] = useState(true);
  const [criticalOnly, setCriticalOnly] = useState(false);
  const [hmacEnabled, setHmacEnabled] = useState(true);
  const [autoBlock, setAutoBlock] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const statusDot = (online) => (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12,
      color: online ? '#1a7f37' : '#cf222e',
      background: online ? 'rgba(26,127,55,0.08)' : 'rgba(207,34,46,0.08)',
      border: `1px solid ${online ? 'rgba(26,127,55,0.2)' : 'rgba(207,34,46,0.2)'}`,
      padding: '2px 10px', borderRadius: 10, fontWeight: 500,
    }}>
      <Circle size={7} fill="currentColor" color="currentColor" />
      {online ? 'Connected' : 'Disconnected'}
    </span>
  );

  return (
    <div style={{ padding: '28px 32px', maxWidth: 820 }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1f2328', marginBottom: 4 }}>Settings</h1>
        <p style={{ color: '#656d76', fontSize: 14 }}>Configure GitHub integration, AI model, and notification preferences</p>
      </div>

      {/* GitHub Integration */}
      <Section icon={GitPullRequest} title="GitHub Integration" color="#1f2328">
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '12px 14px', background: '#f6f8fa', borderRadius: 8,
          border: '1px solid rgba(26,127,55,0.25)', marginBottom: 18,
        }}>
          <div>
            <div style={{ fontSize: 13, color: '#1f2328', fontWeight: 500 }}>acme/payments-service</div>
            <div style={{ fontSize: 11, color: '#656d76', marginTop: 2 }}>Last sync: 2 minutes ago · Webhook active</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {statusDot(true)}
            <button style={{
              background: '#ffffff', border: '1px solid #d0d7de', borderRadius: 6, padding: '5px 12px',
              color: '#656d76', cursor: 'pointer', fontSize: 12, display: 'flex', alignItems: 'center', gap: 4,
            }}>
              <RefreshCw size={12} /> Sync
            </button>
          </div>
        </div>
        <Field label="Repository" value={ghRepo} onChange={setGhRepo} note="Owner/repository format" />
        <Field label="GitHub Token" value={ghToken} onChange={setGhToken} type="password" mono note="Personal access token with repo + webhook permissions" />
        <Field label="Webhook Secret" value={webhookSecret} onChange={setWebhookSecret} type="password" mono note="Used to verify webhook payload signatures" />
        <div style={{ display: 'flex', gap: 10, marginTop: 4, flexWrap: 'wrap' }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, padding: '3px 10px',
            borderRadius: 6, background: 'rgba(26,127,55,0.08)', color: '#1a7f37', border: '1px solid rgba(26,127,55,0.2)',
          }}>
            <Check size={12} /> HMAC verification active
          </span>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, padding: '3px 10px',
            borderRadius: 6, background: 'rgba(9,105,218,0.08)', color: '#0969da', border: '1px solid rgba(9,105,218,0.2)',
          }}>
            <Globe size={12} /> Webhook URL: api.acme.dev/webhook/github
          </span>
        </div>
      </Section>

      {/* AI Model Settings */}
      <Section icon={Cpu} title="AI Model Settings" color="#8250df">
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 13, color: '#1f2328', marginBottom: 8, fontWeight: 500 }}>AI Model</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {[
              { id: 'gpt-4.1',           label: 'GPT-4.1',        sub: 'OpenAI · Best quality', color: '#10a37f' },
              { id: 'claude-sonnet-4-6', label: 'Claude Sonnet',  sub: 'Anthropic · Fast',      color: '#d97706' },
              { id: 'gemini-2.5-pro',    label: 'Gemini 2.5 Pro', sub: 'Google · Balanced',     color: '#4285f4' },
            ].map(m => (
              <div key={m.id} onClick={() => setAiModel(m.id)} style={{
                padding: '12px 14px', borderRadius: 8, cursor: 'pointer', transition: 'all 0.15s',
                border: aiModel === m.id ? `2px solid ${m.color}` : '2px solid #d0d7de',
                background: aiModel === m.id ? `${m.color}08` : '#f6f8fa',
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: aiModel === m.id ? m.color : '#1f2328' }}>{m.label}</div>
                <div style={{ fontSize: 11, color: '#656d76', marginTop: 2 }}>{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
        <Field label="Max Tokens per Review" value={maxTokens} onChange={setMaxTokens} note="Higher = more thorough but slower (recommended: 4096–8192)" />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderTop: '1px solid #eaeef2' }}>
          <div>
            <div style={{ fontSize: 13, color: '#1f2328', fontWeight: 500 }}>Auto-suggest fixes</div>
            <div style={{ fontSize: 11, color: '#656d76' }}>AI will generate diff-style fix suggestions for findings</div>
          </div>
          <Toggle value={true} onChange={() => {}} />
        </div>
      </Section>

      {/* Notifications */}
      <Section icon={Bell} title="Notifications" color="#9a6700">
        {[
          { icon: MessageSquare, label: 'Slack Alerts',  sub: '#engineering-alerts · workspace: acme.slack.com', value: slackEnabled,     set: setSlackEnabled,     color: '#4a154b' },
          { icon: Mail,          label: 'Email Alerts',  sub: 'alerts@acme.dev',                                 value: emailEnabled,      set: setEmailEnabled,      color: '#0969da' },
          { icon: GitPullRequest, label: 'PR Comments',  sub: 'Post AI review as a comment on the GitHub PR',    value: prCommentEnabled,  set: setPrCommentEnabled,  color: '#1f2328' },
        ].map(n => (
          <div key={n.label} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 14px', background: '#f6f8fa', border: '1px solid #eaeef2',
            borderRadius: 8, marginBottom: 10,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <n.icon size={16} color={n.color} />
              <div>
                <div style={{ fontSize: 13, color: '#1f2328', fontWeight: 500 }}>{n.label}</div>
                <div style={{ fontSize: 11, color: '#656d76' }}>{n.sub}</div>
              </div>
            </div>
            <Toggle value={n.value} onChange={n.set} />
          </div>
        ))}
        <div style={{ marginTop: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', background: '#f6f8fa', border: '1px solid #eaeef2', borderRadius: 8 }}>
            <div>
              <div style={{ fontSize: 13, color: '#1f2328', fontWeight: 500 }}>Critical issues only</div>
              <div style={{ fontSize: 11, color: '#656d76' }}>Only notify for high-severity findings</div>
            </div>
            <Toggle value={criticalOnly} onChange={setCriticalOnly} />
          </div>
        </div>
      </Section>

      {/* Security Settings */}
      <Section icon={Shield} title="Security Settings" color="#cf222e">
        {[
          { label: 'HMAC Signature Verification',       sub: 'Validate all incoming webhook payloads with the webhook secret', value: hmacEnabled, set: setHmacEnabled },
          { label: 'Auto-block PRs with Critical Issues', sub: 'Prevent merge if AI detects high-severity vulnerability',       value: autoBlock,   set: setAutoBlock   },
        ].map(s => (
          <div key={s.label} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '12px 14px', background: '#f6f8fa', border: '1px solid #eaeef2',
            borderRadius: 8, marginBottom: 10,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Key size={15} color="#cf222e" />
              <div>
                <div style={{ fontSize: 13, color: '#1f2328', fontWeight: 500 }}>{s.label}</div>
                <div style={{ fontSize: 11, color: '#656d76' }}>{s.sub}</div>
              </div>
            </div>
            <Toggle value={s.value} onChange={s.set} />
          </div>
        ))}
      </Section>

      {/* Save */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
        <button style={{
          background: '#ffffff', border: '1px solid #d0d7de', color: '#656d76',
          borderRadius: 8, padding: '9px 24px', cursor: 'pointer', fontSize: 14, fontWeight: 500,
        }}>Discard</button>
        <button onClick={handleSave} style={{
          background: saved ? '#1a7f37' : '#0969da', border: 'none', color: '#fff',
          borderRadius: 8, padding: '9px 28px', cursor: 'pointer', fontSize: 14, fontWeight: 600,
          display: 'flex', alignItems: 'center', gap: 6, transition: 'background 0.2s',
        }}>
          {saved ? <><Check size={15} /> Saved!</> : 'Save Settings'}
        </button>
      </div>
    </div>
  );
}
