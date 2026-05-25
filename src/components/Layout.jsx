import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

export default function Layout() {
  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100%' }}>
      <Sidebar />
      <main style={{ flex: 1, minHeight: '100vh', overflowY: 'auto', background: '#f6f8fa' }}>
        <Outlet />
      </main>
    </div>
  );
}
