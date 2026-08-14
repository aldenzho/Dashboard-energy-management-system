import { useParams, NavLink, Navigate } from 'react-router-dom';
import GlowCard from '../components/ui/GlowCard';
import { useUsers, useRoles } from '../hooks/useData';

const ALL_PERMISSIONS = [
  'View Dashboard','Manage Stations','Manage Devices',
  'Manage Users','Manage Roles','View Reports','System Settings',
];

const TABS = [
  { label: 'User Management', sub: 'users', dot: 'var(--accent-cyan)' },
  { label: 'Role Management', sub: 'roles', dot: '#c678f5' },
];

const roleColor = (r) => {
  const map = { 'Super Admin':'var(--accent-cyan)', Operator:'#ffab40', Technician:'#c678f5', Viewer:'#888888' };
  return map[r] || '#888888';
};

export default function PermissionManagement() {
  const { sub } = useParams();
  const { users, loading: loadingUsers } = useUsers();
  const { roles, loading: loadingRoles } = useRoles();

  if (!sub) return <Navigate to="/permissions/users" replace />;

  return (
    <div style={{ padding: 'var(--sp-5)', height: '100%', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--sp-4)' }}>

      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '8px' }}>
        {TABS.map(tab => {
          const isActive = sub === tab.sub;
          return (
            <NavLink key={tab.sub} to={`/permissions/${tab.sub}`} style={{
              padding: '8px 18px', borderRadius: '8px', fontSize: '13px', fontWeight: 600,
              border: `1px solid ${isActive ? tab.dot : 'rgba(255,255,255,0.08)'}`,
              background: isActive ? `color-mix(in srgb, ${tab.dot} 10%, transparent)` : 'transparent',
              color: isActive ? tab.dot : 'var(--text-muted)',
              textDecoration: 'none', transition: 'all 0.2s ease',
              display: 'flex', alignItems: 'center', gap: '6px',
            }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background: isActive ? tab.dot : 'rgba(255,255,255,0.2)', display:'inline-block', flexShrink:0 }} />
              {tab.label}
            </NavLink>
          );
        })}
      </div>

      {/* ── User Management ── */}
      {sub === 'users' && (
        <GlowCard title="User Management" style={{ flex: 1 }}>
          {loadingUsers
            ? <div style={{ color:'var(--text-muted)', padding:'20px' }}>Loading users…</div>
            : (
            <table style={{ width:'100%', borderCollapse:'collapse', fontSize:'var(--fs-sm)' }}>
              <thead>
                <tr style={{ color:'var(--text-muted)', borderBottom:'1px solid var(--border-dim)' }}>
                  {['ID','Name','Email','Role','Status','Actions'].map(h => (
                    <th key={h} style={{ padding:'var(--sp-2) var(--sp-3)', textAlign:'left', fontWeight:500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id}
                    style={{ borderBottom:'1px solid rgba(0,212,255,0.04)', transition:'background 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background='rgba(0,212,255,0.05)'}
                    onMouseLeave={e => e.currentTarget.style.background='transparent'}>
                    <td style={{ padding:'var(--sp-3)', color:'var(--text-muted)' }}>{u.id}</td>
                    <td style={{ padding:'var(--sp-3)', color:'var(--text-primary)', fontWeight:500 }}>{u.name}</td>
                    <td style={{ padding:'var(--sp-3)', color:'var(--text-secondary)' }}>{u.email}</td>
                    <td style={{ padding:'var(--sp-3)' }}>
                      <span style={{ color:roleColor(u.role), border:`1px solid ${roleColor(u.role)}`, padding:'2px 8px', borderRadius:'99px', fontSize:'var(--fs-xs)' }}>{u.role}</span>
                    </td>
                    <td style={{ padding:'var(--sp-3)' }}>
                      <span style={{ color:u.status==='Active'?'var(--accent-green)':'var(--text-muted)', fontSize:'var(--fs-xs)' }}>{u.status}</span>
                    </td>
                    <td style={{ padding:'var(--sp-3)' }}>
                      <button style={{ background:'rgba(0,128,255,0.15)', border:'1px solid rgba(0,128,255,0.3)', color:'#4fc3f7', padding:'2px 10px', borderRadius:'var(--radius-sm)', cursor:'pointer', fontSize:'var(--fs-xs)' }}>Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </GlowCard>
      )}

      {/* ── Role Management ── */}
      {sub === 'roles' && (
        loadingRoles
          ? <div style={{ color:'var(--text-muted)', padding:'20px' }}>Loading roles…</div>
          : (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:'16px' }}>
            {roles.map(role => (
              <GlowCard key={role.id} title={role.name} dotColor="purple">
                <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
                  <div style={{ display:'flex', alignItems:'center', gap:'8px' }}>
                    <span style={{ fontSize:'11px', color:'var(--text-muted)' }}>Assigned users:</span>
                    <span style={{ color:role.color, fontWeight:700, fontSize:'13px' }}>{role.user_count}</span>
                  </div>
                  <div style={{ display:'flex', flexDirection:'column', gap:'6px' }}>
                    {ALL_PERMISSIONS.map(perm => {
                      const has = Array.isArray(role.permissions) && role.permissions.includes(perm);
                      return (
                        <div key={perm} style={{ display:'flex', alignItems:'center', gap:'8px', fontSize:'12px' }}>
                          <span style={{
                            width:16, height:16, borderRadius:'4px', flexShrink:0,
                            display:'flex', alignItems:'center', justifyContent:'center',
                            background: has ? `color-mix(in srgb, ${role.color} 20%, transparent)` : 'rgba(255,255,255,0.04)',
                            border:`1px solid ${has ? role.color : 'rgba(255,255,255,0.1)'}`,
                            color: has ? role.color : 'transparent', fontSize:'10px',
                          }}>✓</span>
                          <span style={{ color: has ? 'var(--text-primary)' : 'var(--text-muted)' }}>{perm}</span>
                        </div>
                      );
                    })}
                  </div>
                  <button style={{
                    marginTop:'4px',
                    background:`color-mix(in srgb, ${role.color} 10%, transparent)`,
                    border:`1px solid ${role.color}40`, color:role.color,
                    padding:'6px 12px', borderRadius:'6px', cursor:'pointer',
                    fontSize:'12px', fontWeight:600, transition:'all 0.2s',
                  }}>Edit Role</button>
                </div>
              </GlowCard>
            ))}
          </div>
        )
      )}
    </div>
  );
}
