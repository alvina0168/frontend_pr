export default function StatCard({ icon: Icon, label, value, sub, color = '#0969da', trend }) {
  return (
    <div style={{
      background: '#ffffff', border: '1px solid #d0d7de', borderRadius: 12,
      padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: 12,
      position: 'relative', overflow: 'hidden',
      boxShadow: '0 1px 3px rgba(31,35,40,0.06)',
    }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: color, borderRadius: '12px 12px 0 0' }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ color: '#656d76', fontSize: 13, fontWeight: 500 }}>{label}</span>
        <div style={{ background: `${color}14`, borderRadius: 8, padding: 8 }}>
          <Icon size={18} color={color} />
        </div>
      </div>
      <div>
        <div style={{ fontSize: 32, fontWeight: 700, color: '#1f2328', lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontSize: 12, color: '#656d76', marginTop: 4 }}>{sub}</div>}
      </div>
      {trend !== undefined && (
        <div style={{ fontSize: 12, color: trend >= 0 ? '#1a7f37' : '#cf222e', fontWeight: 500 }}>
          {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}% vs yesterday
        </div>
      )}
    </div>
  );
}
