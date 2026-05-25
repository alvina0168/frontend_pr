import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, GitPullRequest, User, GitBranch,
  CheckCircle, Clock, FileCode, ChevronRight, Shield,
} from 'lucide-react';
import { StatusBadge, RiskBadge, SeverityBadge } from '../components/Badge';
import { pullRequests } from '../data/mockData';

const card = (extra = {}) => ({
  background: '#ffffff', border: '1px solid #d0d7de', borderRadius: 12,
  boxShadow: '0 1px 3px rgba(31,35,40,0.06)', ...extra,
});

const categoryColor = {
  security: '#cf222e', reliability: '#0969da', performance: '#9a6700', style: '#8250df',
};
const categoryBg = {
  security: 'rgba(207,34,46,0.08)', reliability: 'rgba(9,105,218,0.08)',
  performance: 'rgba(154,103,0,0.08)', style: 'rgba(130,80,223,0.08)',
};

export default function PRDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const pr = pullRequests.find(p => p.id === parseInt(id));

  if (!pr) return (
    <div style={{ padding: 48, textAlign: 'center', color: '#656d76' }}>
      <GitPullRequest size={48} style={{ margin: '0 auto 16px' }} />
      <div style={{ fontSize: 20, fontWeight: 600, color: '#1f2328', marginBottom: 8 }}>PR not found</div>
      <button onClick={() => navigate('/prs')} style={{
        background: '#f6f8fa', border: '1px solid #d0d7de', color: '#0969da', borderRadius: 8,
        padding: '8px 20px', cursor: 'pointer', fontSize: 14,
      }}>Back to Pull Requests</button>
    </div>
  );

  const highCount = pr.findings.filter(f => f.severity === 'high').length;
  const medCount  = pr.findings.filter(f => f.severity === 'medium').length;
  const lowCount  = pr.findings.filter(f => f.severity === 'low').length;

  const scoreColor = pr.riskScore >= 70 ? '#cf222e' : pr.riskScore >= 40 ? '#9a6700' : '#1a7f37';
  const scoreTrack = pr.riskScore >= 70 ? 'rgba(207,34,46,0.12)' : pr.riskScore >= 40 ? 'rgba(154,103,0,0.12)' : 'rgba(26,127,55,0.12)';
  const scoreGradient = `conic-gradient(${scoreColor} ${pr.riskScore * 3.6}deg, #eaeef2 0deg)`;

  return (
    <div style={{ padding: '28px 32px' }}>
      {/* Back */}
      <button onClick={() => navigate('/prs')} style={{
        display: 'flex', alignItems: 'center', gap: 6, background: 'none', border: 'none',
        color: '#656d76', cursor: 'pointer', fontSize: 13, marginBottom: 20, padding: 0,
      }}>
        <ArrowLeft size={15} /> Back to Pull Requests
      </button>

      {/* PR Header card */}
      <div style={{ ...card({ padding: '24px 28px', marginBottom: 20 }) }}>
        {/* Row 1: PR number + title + badges */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <span style={{ fontSize: 13, color: '#0969da', fontWeight: 700, flexShrink: 0 }}>#{pr.id}</span>
            <h1 style={{ fontSize: 18, fontWeight: 700, color: '#1f2328', margin: 0 }}>{pr.title}</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
            <RiskBadge risk={pr.risk} />
            <StatusBadge status={pr.status} />
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: '1px solid #eaeef2', marginBottom: 16 }} />

        {/* Row 2: meta info grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, auto)', gap: '10px 32px', width: 'fit-content' }}>
          {[
            { icon: User,     label: 'Author',   value: pr.author },
            { icon: FileCode, label: 'Repo',     value: pr.repo   },
            { icon: Clock,    label: 'Review Time', value: pr.reviewTime },
            { icon: GitBranch, label: 'Branch',
              value: <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <code style={{ background: '#f6f8fa', border: '1px solid #eaeef2', padding: '1px 6px', borderRadius: 4, fontSize: 11, color: '#1f2328' }}>{pr.branch}</code>
                <span style={{ color: '#afb8c1', fontSize: 11 }}>→</span>
                <code style={{ background: '#f6f8fa', border: '1px solid #eaeef2', padding: '1px 6px', borderRadius: 4, fontSize: 11, color: '#1f2328' }}>{pr.base}</code>
              </span>
            },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <span style={{ fontSize: 11, color: '#afb8c1', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{label}</span>
              <span style={{ fontSize: 13, color: '#1f2328', display: 'flex', alignItems: 'center', gap: 5 }}>
                <Icon size={13} color="#656d76" />
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Row 3: diff stats */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 16, paddingTop: 16, borderTop: '1px solid #eaeef2' }}>
          <span style={{ fontSize: 13, color: '#1a7f37', fontWeight: 600 }}>+{pr.additions} additions</span>
          <span style={{ color: '#eaeef2' }}>|</span>
          <span style={{ fontSize: 13, color: '#cf222e', fontWeight: 600 }}>-{pr.deletions} deletions</span>
          <span style={{ color: '#eaeef2' }}>|</span>
          <span style={{ fontSize: 13, color: '#656d76' }}>{pr.changedFiles.length} files changed</span>
        </div>
      </div>

      {/* 2-column layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        {/* Left column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* AI Summary */}
          <div style={{ ...card({ padding: 24 }) }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <div style={{ background: 'rgba(9,105,218,0.08)', border: '1px solid rgba(9,105,218,0.15)', borderRadius: 8, padding: 6 }}>
                <Shield size={16} color="#0969da" />
              </div>
              <span style={{ fontSize: 15, fontWeight: 600, color: '#1f2328' }}>AI Review Summary</span>
            </div>
            <p style={{ fontSize: 14, color: '#656d76', lineHeight: 1.6, margin: 0 }}>{pr.summary}</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
              {[
                { label: `${highCount} High`,   color: '#cf222e', bg: 'rgba(207,34,46,0.08)',  border: 'rgba(207,34,46,0.2)'  },
                { label: `${medCount} Medium`,  color: '#9a6700', bg: 'rgba(154,103,0,0.08)',  border: 'rgba(154,103,0,0.2)'  },
                { label: `${lowCount} Low`,     color: '#1a7f37', bg: 'rgba(26,127,55,0.08)',  border: 'rgba(26,127,55,0.2)'  },
              ].map(p => (
                <span key={p.label} style={{ background: p.bg, color: p.color, border: `1px solid ${p.border}`, padding: '4px 12px', borderRadius: 20, fontSize: 12, fontWeight: 600 }}>{p.label}</span>
              ))}
            </div>
          </div>

          {/* Findings */}
          {pr.findings.length > 0 && (
            <div style={{ ...card({ padding: 24 }) }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328', marginBottom: 16 }}>
                Findings ({pr.findings.length})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {pr.findings.map(f => (
                  <div key={f.id} style={{
                    background: '#f6f8fa', borderRadius: 10, padding: '14px 16px',
                    border: `1px solid ${f.severity === 'high' ? 'rgba(207,34,46,0.25)' : f.severity === 'medium' ? 'rgba(154,103,0,0.2)' : '#eaeef2'}`,
                  }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 8, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <SeverityBadge severity={f.severity} />
                        <span style={{
                          fontSize: 11, background: categoryBg[f.category] || '#f6f8fa',
                          color: categoryColor[f.category] || '#656d76',
                          padding: '2px 7px', borderRadius: 4, fontWeight: 600,
                        }}>
                          {f.category}
                        </span>
                      </div>
                      <span style={{ fontSize: 11, color: '#656d76', fontFamily: 'monospace', background: '#ffffff', border: '1px solid #eaeef2', padding: '2px 6px', borderRadius: 4 }}>
                        {f.file}:{f.line}
                      </span>
                    </div>
                    <p style={{ fontSize: 13, color: '#1f2328', margin: '0 0 10px', lineHeight: 1.5 }}>{f.issue}</p>
                    {f.fix && (
                      <>
                        <div style={{ fontSize: 11, color: '#656d76', marginBottom: 6, fontWeight: 600, letterSpacing: '0.04em' }}>SUGGESTED FIX</div>
                        <pre style={{
                          background: '#ffffff', border: '1px solid #d0d7de', borderRadius: 6,
                          padding: '10px 14px', fontSize: 12, margin: 0,
                          overflow: 'auto', lineHeight: 1.6, fontFamily: 'ui-monospace, Consolas, monospace',
                        }}>
                          {f.fix.split('\n').map((line, i) => (
                            <div key={i} style={{
                              color: line.startsWith('+') ? '#1a7f37' : line.startsWith('-') ? '#cf222e' : '#1f2328',
                              background: line.startsWith('+') ? 'rgba(26,127,55,0.06)' : line.startsWith('-') ? 'rgba(207,34,46,0.06)' : 'transparent',
                              margin: '0 -14px', padding: '0 14px',
                            }}>{line}</div>
                          ))}
                        </pre>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Timeline */}
          <div style={{ ...card({ padding: 24 }) }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328', marginBottom: 16 }}>Timeline</div>
            <div style={{ position: 'relative', paddingLeft: 24 }}>
              <div style={{ position: 'absolute', left: 7, top: 6, bottom: 6, width: 1, background: '#d0d7de' }} />
              {pr.timeline.map((t, i) => (
                <div key={i} style={{ display: 'flex', gap: 14, marginBottom: i < pr.timeline.length - 1 ? 16 : 0, position: 'relative' }}>
                  <div style={{
                    position: 'absolute', left: -24, top: 4, width: 10, height: 10, borderRadius: '50%',
                    background: i === pr.timeline.length - 1 ? '#0969da' : '#ffffff',
                    border: `2px solid ${i === pr.timeline.length - 1 ? '#0969da' : '#d0d7de'}`,
                    zIndex: 1,
                  }} />
                  <div>
                    <div style={{ fontSize: 12, color: '#656d76', marginBottom: 2 }}>{t.time}</div>
                    <div style={{ fontSize: 13, color: '#1f2328' }}>{t.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Risk Score gauge */}
          <div style={{ ...card({ padding: 24, textAlign: 'center' }) }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1f2328', marginBottom: 20 }}>Risk Score</div>
            <div style={{ position: 'relative', width: 120, height: 120, margin: '0 auto 16px' }}>
              <div style={{
                width: 120, height: 120, borderRadius: '50%',
                background: scoreGradient,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{
                  width: 88, height: 88, borderRadius: '50%', background: '#ffffff',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  boxShadow: 'inset 0 1px 4px rgba(31,35,40,0.08)',
                }}>
                  <span style={{ fontSize: 28, fontWeight: 800, color: scoreColor }}>{pr.riskScore}</span>
                  <span style={{ fontSize: 10, color: '#656d76' }}>/ 100</span>
                </div>
              </div>
            </div>
            <RiskBadge risk={pr.risk} />
          </div>

          {/* Changed Files */}
          <div style={{ ...card({ padding: 24 }) }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1f2328', marginBottom: 14 }}>Changed Files</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {pr.changedFiles.map(f => (
                <div key={f} style={{
                  display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
                  background: '#f6f8fa', border: '1px solid #eaeef2', borderRadius: 6,
                }}>
                  <FileCode size={13} color="#656d76" />
                  <span style={{ fontSize: 12, color: '#1f2328', fontFamily: 'monospace', flex: 1 }}>{f}</span>
                  <ChevronRight size={12} color="#afb8c1" />
                </div>
              ))}
            </div>
          </div>

          {/* Finding Summary bars */}
          <div style={{ ...card({ padding: 24 }) }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1f2328', marginBottom: 14 }}>Finding Summary</div>
            {[
              { label: 'High',   count: highCount, color: '#cf222e' },
              { label: 'Medium', count: medCount,  color: '#9a6700' },
              { label: 'Low',    count: lowCount,  color: '#1a7f37' },
            ].map(s => (
              <div key={s.label} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 5 }}>
                  <span style={{ color: s.color, fontWeight: 600 }}>{s.label}</span>
                  <span style={{ color: '#656d76' }}>{s.count}</span>
                </div>
                <div style={{ height: 6, background: '#eaeef2', borderRadius: 3 }}>
                  <div style={{
                    height: 6, borderRadius: 3, background: s.color,
                    width: pr.findings.length > 0 ? `${(s.count / pr.findings.length) * 100}%` : '0%',
                    transition: 'width 0.6s ease',
                  }} />
                </div>
              </div>
            ))}
            {pr.findings.length === 0 && (
              <div style={{ textAlign: 'center', color: '#1a7f37', fontSize: 13, padding: '12px 0' }}>
                <CheckCircle size={24} style={{ margin: '0 auto 8px' }} />
                No issues found
              </div>
            )}
          </div>

          {/* PR Info */}
          <div style={{ ...card({ padding: 24 }) }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#1f2328', marginBottom: 14 }}>PR Info</div>
            {[
              { label: 'Repository', value: pr.repo },
              { label: 'Author',     value: pr.author },
              { label: 'Branch',     value: pr.branch },
              { label: 'Base',       value: pr.base },
              { label: 'Opened',     value: new Date(pr.createdAt).toLocaleString() },
            ].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, gap: 8, paddingBottom: 10, borderBottom: '1px solid #f6f8fa' }}>
                <span style={{ fontSize: 12, color: '#656d76', flexShrink: 0 }}>{row.label}</span>
                <span style={{ fontSize: 12, color: '#1f2328', textAlign: 'right', wordBreak: 'break-all' }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
