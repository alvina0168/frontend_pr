import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, GitPullRequest } from 'lucide-react';
import { StatusBadge, RiskBadge } from '../components/Badge';
import { pullRequests } from '../data/mockData';

const ALL = 'all';

const headers = ['PR', 'Title', 'Author', 'Branch', 'Risk', 'Status'];

export default function PullRequests() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState(ALL);
  const [riskFilter, setRiskFilter] = useState(ALL);

  const filtered = pullRequests.filter(pr => {
    const matchSearch = search === '' ||
      pr.title.toLowerCase().includes(search.toLowerCase()) ||
      pr.author.toLowerCase().includes(search.toLowerCase()) ||
      String(pr.id).includes(search);
    const matchStatus = statusFilter === ALL || pr.status === statusFilter;
    const matchRisk   = riskFilter === ALL   || pr.risk   === riskFilter;
    return matchSearch && matchStatus && matchRisk;
  });

  const dropdownStyle = {
    background: '#f6f8fa', border: '1px solid #d0d7de', borderRadius: 8,
    padding: '7px 28px 7px 10px', color: '#1f2328', fontSize: 13, outline: 'none',
    cursor: 'pointer', appearance: 'none', WebkitAppearance: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23656d76' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`,
    backgroundRepeat: 'no-repeat', backgroundPosition: 'right 8px center',
  };

  return (
    <div style={{ padding: '28px 32px' }}>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: '#1f2328', marginBottom: 4 }}>Pull Requests</h1>
        <p style={{ color: '#656d76', fontSize: 14 }}>{filtered.length} of {pullRequests.length} pull requests</p>
      </div>

      {/* Search + Filters */}
      <div style={{
        background: '#ffffff', border: '1px solid #d0d7de', borderRadius: '12px 12px 0 0',
        padding: '14px 20px', display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap',
        borderBottom: 'none',
      }}>
        <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
          <Search size={15} color="#656d76" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by title, author, or PR #"
            style={{
              width: '100%', background: '#f6f8fa', border: '1px solid #d0d7de', borderRadius: 8,
              padding: '7px 12px 7px 34px', color: '#1f2328', fontSize: 13, outline: 'none',
            }}
          />
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Filter size={14} color="#656d76" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <label style={{ fontSize: 13, color: '#656d76', whiteSpace: 'nowrap' }}>Status</label>
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={dropdownStyle}>
              <option value="all">All</option>
              <option value="completed">Completed</option>
              <option value="reviewing">Reviewing</option>
              <option value="failed">Failed</option>
              <option value="needs-attention">Needs Attention</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <label style={{ fontSize: 13, color: '#656d76' }}>Risk</label>
            <select value={riskFilter} onChange={e => setRiskFilter(e.target.value)} style={dropdownStyle}>
              <option value="all">All</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table */}
      <div style={{
        background: '#ffffff', border: '1px solid #d0d7de', borderRadius: '0 0 12px 12px',
        boxShadow: '0 1px 3px rgba(31,35,40,0.06)', overflow: 'hidden',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f6f8fa', borderBottom: '1px solid #d0d7de' }}>
              {headers.map(h => (
                <th key={h} style={{
                  textAlign: 'left', padding: '10px 16px',
                  fontSize: 12, fontWeight: 600, color: '#656d76',
                  textTransform: 'uppercase', letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={headers.length} style={{ padding: '60px 20px', textAlign: 'center' }}>
                  <GitPullRequest size={36} color="#d0d7de" style={{ margin: '0 auto 10px' }} />
                  <div style={{ color: '#656d76', fontSize: 14 }}>No pull requests match your filters</div>
                </td>
              </tr>
            ) : filtered.map((pr, idx) => (
              <tr key={pr.id}
                onClick={() => navigate(`/prs/${pr.id}`)}
                style={{
                  borderBottom: idx < filtered.length - 1 ? '1px solid #eaeef2' : 'none',
                  cursor: 'pointer', transition: 'background 0.12s',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#f6f8fa'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {/* PR # */}
                <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <GitPullRequest size={14} color="#0969da" />
                    <span style={{ fontSize: 13, fontWeight: 700, color: '#0969da' }}>#{pr.id}</span>
                  </div>
                </td>

                {/* Title */}
                <td style={{ padding: '14px 16px', maxWidth: 260 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#1f2328',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {pr.title}
                  </div>
                </td>

                {/* Author */}
                <td style={{ padding: '14px 16px', whiteSpace: 'nowrap' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                    <div style={{
                      width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                      background: 'linear-gradient(135deg, #0969da, #8250df)',
                      fontSize: 9, fontWeight: 700, color: '#fff',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>{pr.avatar}</div>
                    <span style={{ fontSize: 13, color: '#1f2328' }}>{pr.author}</span>
                  </div>
                </td>

                {/* Branch */}
                <td style={{ padding: '14px 16px' }}>
                  <code style={{
                    fontSize: 11, background: '#f6f8fa', border: '1px solid #eaeef2',
                    padding: '2px 7px', borderRadius: 4, color: '#656d76', whiteSpace: 'nowrap',
                  }}>{pr.branch}</code>
                </td>

                {/* Risk badge */}
                <td style={{ padding: '14px 16px' }}>
                  <RiskBadge risk={pr.risk} />
                </td>

                {/* Status badge */}
                <td style={{ padding: '14px 16px' }}>
                  <StatusBadge status={pr.status} />
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
