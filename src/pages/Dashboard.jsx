import { useNavigate } from 'react-router-dom';
import {
  GitPullRequest, AlertTriangle, Clock, CheckCircle, Activity,
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts';
import StatCard from '../components/StatCard';
import { StatusBadge, RiskBadge } from '../components/Badge';
import {
  pullRequests, recentActivity, reviewsPerDay,
  riskDistribution, reviewQueue,
} from '../data/mockData';

const card = (style) => ({
  background: '#ffffff', border: '1px solid #d0d7de', borderRadius: 12,
  boxShadow: '0 1px 3px rgba(31,35,40,0.06)', ...style,
});

const activityColor = { danger: '#cf222e', warning: '#9a6700', success: '#1a7f37' };
const tt = { contentStyle: { background: '#fff', border: '1px solid #d0d7de', borderRadius: 8, boxShadow: '0 4px 12px rgba(31,35,40,0.1)' }, labelStyle: { color: '#1f2328' } };

export default function Dashboard() {
  const navigate = useNavigate();
  const total    = pullRequests.length;
  const active   = pullRequests.filter(p => p.status === 'reviewing' || p.status === 'processing').length;
  const critical = pullRequests.flatMap(p => p.findings).filter(f => f.severity === 'high').length;

  return (
    <div style={{ padding: '28px 32px' }}>
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1f2328', marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: '#656d76', fontSize: 14 }}>AI-powered pull request security & quality monitoring</p>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        <StatCard icon={GitPullRequest} label="Total PRs Reviewed" value={total}   sub="All time"        color="#0969da" trend={12} />
        <StatCard icon={Activity}       label="Active Reviews"     value={active}   sub="In progress now" color="#8250df" />
        <StatCard icon={AlertTriangle}  label="Critical Issues"    value={critical} sub="Across all PRs"  color="#cf222e" trend={-8} />
        <StatCard icon={Clock}          label="Avg Review Time"    value="2.4m"     sub="Last 7 days"     color="#1a7f37" trend={-5} />
      </div>

      {/* Middle row */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Area chart */}
        <div style={{ ...card({ padding: 24 }) }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328' }}>Reviews per Day</div>
            <div style={{ fontSize: 12, color: '#656d76' }}>Last 7 days</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={reviewsPerDay}>
              <defs>
                <linearGradient id="gReviews" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#0969da" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#0969da" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gCritical" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#cf222e" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#cf222e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eaeef2" />
              <XAxis dataKey="date" stroke="#afb8c1" tick={{ fontSize: 11, fill: '#656d76' }} />
              <YAxis stroke="#afb8c1" tick={{ fontSize: 11, fill: '#656d76' }} />
              <Tooltip {...tt} />
              <Area type="monotone" dataKey="reviews" stroke="#0969da" fill="url(#gReviews)" name="Reviews" strokeWidth={2} />
              <Area type="monotone" dataKey="critical" stroke="#cf222e" fill="url(#gCritical)" name="Critical" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Risk distribution pie */}
        <div style={{ ...card({ padding: 24 }) }}>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328' }}>Risk Distribution</div>
            <div style={{ fontSize: 12, color: '#656d76' }}>By severity level</div>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={riskDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {riskDistribution.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip {...tt} />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
            {riskDistribution.map(d => (
              <div key={d.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: 2, background: d.color }} />
                  <span style={{ color: '#656d76' }}>{d.name}</span>
                </div>
                <span style={{ color: '#1f2328', fontWeight: 600 }}>{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {/* Recent Activity */}
        <div style={{ ...card({ padding: 24 }) }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328', marginBottom: 14 }}>Recent Activity</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {recentActivity.map((a, i) => (
              <div key={i}
                onClick={() => navigate(`/prs/${a.id}`)}
                style={{ display: 'flex', gap: 10, alignItems: 'flex-start', cursor: 'pointer',
                  padding: '8px 10px', borderRadius: 8, transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#f6f8fa'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: activityColor[a.type], marginTop: 4, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, color: '#1f2328', lineHeight: 1.4 }}>{a.msg}</div>
                  <div style={{ fontSize: 11, color: '#656d76', marginTop: 2 }}>{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Review Queue */}
        <div style={{ ...card({ padding: 24 }) }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328', marginBottom: 14 }}>Review Queue</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 16 }}>
            {[
              { label: 'Pending',    count: 0,                    color: '#656d76' },
              { label: 'Processing', count: reviewQueue.length,   color: '#8250df' },
              { label: 'Completed',  count: pullRequests.filter(p => p.status === 'completed').length, color: '#1a7f37' },
            ].map(q => (
              <div key={q.label} style={{ background: '#f6f8fa', border: '1px solid #eaeef2', borderRadius: 8, padding: '10px 8px', textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: q.color }}>{q.count}</div>
                <div style={{ fontSize: 11, color: '#656d76' }}>{q.label}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {reviewQueue.map(q => (
              <div key={q.id}
                onClick={() => navigate(`/prs/${q.id}`)}
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  padding: '10px 12px', background: '#f6f8fa', border: '1px solid #eaeef2',
                  borderRadius: 8, cursor: 'pointer', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#eaeef2'}
                onMouseLeave={e => e.currentTarget.style.background = '#f6f8fa'}
              >
                <div>
                  <div style={{ fontSize: 13, color: '#1f2328', fontWeight: 500 }}>#{q.id} {q.title}</div>
                  <div style={{ fontSize: 11, color: '#656d76' }}>by {q.author}</div>
                </div>
                <StatusBadge status={q.status} />
              </div>
            ))}
            {reviewQueue.length === 0 && (
              <div style={{ textAlign: 'center', padding: '20px 0', color: '#656d76', fontSize: 13 }}>
                <CheckCircle size={24} style={{ margin: '0 auto 8px' }} />
                Queue is empty
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Recent PRs table */}
      <div style={{ ...card({ padding: 24, marginTop: 16 }) }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328' }}>Recent Pull Requests</div>
          <button onClick={() => navigate('/prs')} style={{
            background: '#ffffff', border: '1px solid #d0d7de', color: '#0969da', borderRadius: 6,
            padding: '5px 14px', fontSize: 13, cursor: 'pointer', fontWeight: 500,
          }}>View all</button>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #eaeef2' }}>
              {['PR', 'Title', 'Author', 'Status', 'Risk', 'Review Time'].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '8px 12px', fontSize: 12, color: '#656d76', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pullRequests.slice(0, 5).map(pr => (
              <tr key={pr.id}
                onClick={() => navigate(`/prs/${pr.id}`)}
                style={{ borderBottom: '1px solid #eaeef2', cursor: 'pointer', transition: 'background 0.15s' }}
                onMouseEnter={e => e.currentTarget.style.background = '#f6f8fa'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                <td style={{ padding: '12px 12px', fontSize: 13, color: '#0969da', fontWeight: 600 }}>#{pr.id}</td>
                <td style={{ padding: '12px 12px', fontSize: 13, color: '#1f2328', maxWidth: 240 }}>
                  <div style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{pr.title}</div>
                </td>
                <td style={{ padding: '12px 12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{
                      width: 26, height: 26, borderRadius: '50%',
                      background: 'linear-gradient(135deg, #0969da, #8250df)',
                      fontSize: 10, fontWeight: 700, color: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>{pr.avatar}</div>
                    <span style={{ fontSize: 13, color: '#1f2328' }}>{pr.author}</span>
                  </div>
                </td>
                <td style={{ padding: '12px 12px' }}><StatusBadge status={pr.status} /></td>
                <td style={{ padding: '12px 12px' }}><RiskBadge risk={pr.risk} /></td>
                <td style={{ padding: '12px 12px', fontSize: 13, color: '#656d76' }}>{pr.reviewTime}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
