const riskConfig = {
  high:    { bg: 'rgba(207,34,46,0.08)',  text: '#cf222e', border: 'rgba(207,34,46,0.25)'  },
  medium:  { bg: 'rgba(154,103,0,0.08)',  text: '#9a6700', border: 'rgba(154,103,0,0.25)'  },
  low:     { bg: 'rgba(26,127,55,0.08)',  text: '#1a7f37', border: 'rgba(26,127,55,0.25)'  },
  critical:{ bg: 'rgba(207,34,46,0.08)',  text: '#cf222e', border: 'rgba(207,34,46,0.25)'  },
};

const statusConfig = {
  completed:        { bg: 'rgba(26,127,55,0.08)',   text: '#1a7f37', label: 'Completed'      },
  reviewing:        { bg: 'rgba(9,105,218,0.08)',   text: '#0969da', label: 'Reviewing'      },
  failed:           { bg: 'rgba(207,34,46,0.08)',   text: '#cf222e', label: 'Failed'          },
  'needs-attention':{ bg: 'rgba(154,103,0,0.08)',   text: '#9a6700', label: 'Needs Attention' },
  processing:       { bg: 'rgba(130,80,223,0.08)',  text: '#8250df', label: 'Processing'      },
};

export function RiskBadge({ risk }) {
  const c = riskConfig[risk] || riskConfig.low;
  return (
    <span style={{
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
      padding: '2px 8px', borderRadius: 4, fontSize: 12, fontWeight: 600,
      textTransform: 'uppercase', letterSpacing: '0.04em',
    }}>
      {risk}
    </span>
  );
}

export function StatusBadge({ status }) {
  const c = statusConfig[status] || statusConfig.reviewing;
  return (
    <span style={{
      background: c.bg, color: c.text,
      padding: '3px 10px', borderRadius: 12, fontSize: 12, fontWeight: 500,
      display: 'inline-flex', alignItems: 'center', gap: 5,
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%', background: c.text,
      }} />
      {c.label}
    </span>
  );
}

export function SeverityBadge({ severity }) {
  const c = riskConfig[severity] || riskConfig.low;
  return (
    <span style={{
      background: c.bg, color: c.text, border: `1px solid ${c.border}`,
      padding: '2px 7px', borderRadius: 4, fontSize: 11, fontWeight: 600,
      textTransform: 'uppercase',
    }}>
      {severity}
    </span>
  );
}

export function LabelTag({ label }) {
  return (
    <span style={{
      background: 'rgba(9,105,218,0.08)', color: '#0969da',
      border: '1px solid rgba(9,105,218,0.2)',
      padding: '1px 8px', borderRadius: 12, fontSize: 11, fontWeight: 500,
    }}>
      {label}
    </span>
  );
}
