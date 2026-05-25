import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
} from 'recharts';
import { TrendingUp, Shield, Zap, GitMerge } from 'lucide-react';
import { reviewsPerDay, avgReviewTime, vulnerabilityBreakdown, teamMetrics } from '../data/mockData';

const card = (extra = {}) => ({
  background: '#ffffff', border: '1px solid #d0d7de', borderRadius: 12,
  boxShadow: '0 1px 3px rgba(31,35,40,0.06)', ...extra,
});

const tt = {
  contentStyle: { background: '#fff', border: '1px solid #d0d7de', borderRadius: 8, boxShadow: '0 4px 12px rgba(31,35,40,0.1)' },
  labelStyle: { color: '#1f2328' },
};

const successRate = [
  { date: 'May 19', rate: 78 }, { date: 'May 20', rate: 82 }, { date: 'May 21', rate: 90 },
  { date: 'May 22', rate: 75 }, { date: 'May 23', rate: 88 }, { date: 'May 24', rate: 84 }, { date: 'May 25', rate: 91 },
];

const topVulnerabilities = [
  { name: 'SQL Injection',    count: 12 },
  { name: 'Missing nil check', count: 9 },
  { name: 'Unvalidated input', count: 8 },
  { name: 'Hardcoded secret',  count: 6 },
  { name: 'Expired token',     count: 5 },
  { name: 'Race condition',    count: 4 },
];

const metricCards = [
  { label: 'Avg AI Review Time',  value: teamMetrics.avgReviewTime,             icon: Zap,       color: '#8250df', sub: '↓ 0.3m vs last week' },
  { label: 'Critical Issues Found', value: teamMetrics.criticalIssues,          icon: Shield,    color: '#cf222e', sub: 'Since project start'  },
  { label: 'Auto-fixes Applied',  value: teamMetrics.autoFixesApplied,          icon: TrendingUp, color: '#1a7f37', sub: 'Accepted by devs'    },
  { label: 'PRs Merged Clean',    value: `${teamMetrics.prsMergedClean}%`,      icon: GitMerge,  color: '#0969da', sub: 'Of total reviewed'    },
];

const axisProps = { stroke: '#afb8c1', tick: { fontSize: 11, fill: '#656d76' } };

export default function Analytics() {
  return (
    <div style={{ padding: '28px 32px' }}>
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1f2328', marginBottom: 4 }}>Analytics</h1>
        <p style={{ color: '#656d76', fontSize: 14 }}>Review trends, vulnerability patterns, and team performance</p>
      </div>

      {/* Team metric cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {metricCards.map(m => (
          <div key={m.label} style={{ ...card({ padding: '20px 22px', position: 'relative', overflow: 'hidden' }) }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: m.color, borderRadius: '12px 12px 0 0' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <span style={{ fontSize: 12, color: '#656d76', fontWeight: 500 }}>{m.label}</span>
              <div style={{ background: `${m.color}14`, borderRadius: 8, padding: 7 }}>
                <m.icon size={16} color={m.color} />
              </div>
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, color: '#1f2328', marginBottom: 4 }}>{m.value}</div>
            <div style={{ fontSize: 11, color: m.color, fontWeight: 500 }}>{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div style={{ ...card({ padding: 24 }) }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328' }}>Reviews per Day</div>
            <div style={{ fontSize: 12, color: '#656d76' }}>Total reviews and critical finds — last 7 days</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={reviewsPerDay} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eaeef2" />
              <XAxis dataKey="date" {...axisProps} />
              <YAxis {...axisProps} />
              <Tooltip {...tt} />
              <Bar dataKey="reviews" name="Reviews" fill="#0969da" radius={[4, 4, 0, 0]} />
              <Bar dataKey="critical" name="Critical" fill="#cf222e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ ...card({ padding: 24 }) }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328' }}>Average Review Time</div>
            <div style={{ fontSize: 12, color: '#656d76' }}>Minutes — last 7 days</div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={avgReviewTime}>
              <defs>
                <linearGradient id="gTime" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#8250df" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#8250df" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eaeef2" />
              <XAxis dataKey="date" {...axisProps} />
              <YAxis {...axisProps} domain={[1.5, 4]} />
              <Tooltip {...tt} formatter={v => [`${v}m`, 'Avg time']} />
              <Area type="monotone" dataKey="minutes" stroke="#8250df" fill="url(#gTime)" strokeWidth={2} dot={{ fill: '#8250df', r: 4, stroke: '#fff', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
        <div style={{ ...card({ padding: 24 }) }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328' }}>Vulnerability Breakdown</div>
            <div style={{ fontSize: 12, color: '#656d76' }}>By category</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={vulnerabilityBreakdown} cx="50%" cy="50%" innerRadius={48} outerRadius={78} dataKey="value" paddingAngle={4}>
                  {vulnerabilityBreakdown.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip {...tt} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
              {vulnerabilityBreakdown.map(d => (
                <div key={d.name}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <div style={{ width: 8, height: 8, borderRadius: 2, background: d.color }} />
                      <span style={{ color: '#656d76' }}>{d.name}</span>
                    </div>
                    <span style={{ color: '#1f2328', fontWeight: 600 }}>{d.value}%</span>
                  </div>
                  <div style={{ height: 4, background: '#eaeef2', borderRadius: 2 }}>
                    <div style={{ height: 4, width: `${d.value}%`, background: d.color, borderRadius: 2 }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ ...card({ padding: 24 }) }}>
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328' }}>PR Success Rate</div>
            <div style={{ fontSize: 12, color: '#656d76' }}>% of PRs merged without critical issues</div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={successRate}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eaeef2" />
              <XAxis dataKey="date" {...axisProps} />
              <YAxis {...axisProps} domain={[60, 100]} unit="%" />
              <Tooltip {...tt} formatter={v => [`${v}%`, 'Success rate']} />
              <Line type="monotone" dataKey="rate" stroke="#1a7f37" strokeWidth={2.5} dot={{ fill: '#1a7f37', r: 4, stroke: '#fff', strokeWidth: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top vulnerabilities */}
      <div style={{ ...card({ padding: 24 }) }}>
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#1f2328' }}>Top Vulnerabilities Detected</div>
          <div style={{ fontSize: 12, color: '#656d76' }}>Most common issues across all reviewed PRs</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {topVulnerabilities.map((v, i) => {
            const maxCount = topVulnerabilities[0].count;
            const pct = (v.count / maxCount) * 100;
            const color = i === 0 ? '#cf222e' : i < 3 ? '#9a6700' : '#0969da';
            return (
              <div key={v.name} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: 24, fontSize: 12, color: '#656d76', textAlign: 'right', flexShrink: 0, fontWeight: 600 }}>#{i + 1}</div>
                <div style={{ width: 160, fontSize: 13, color: '#1f2328', flexShrink: 0 }}>{v.name}</div>
                <div style={{ flex: 1, height: 8, background: '#eaeef2', borderRadius: 4 }}>
                  <div style={{ height: 8, borderRadius: 4, background: color, width: `${pct}%`, transition: 'width 0.6s ease' }} />
                </div>
                <div style={{ width: 30, fontSize: 13, fontWeight: 700, color: color, textAlign: 'right' }}>{v.count}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
