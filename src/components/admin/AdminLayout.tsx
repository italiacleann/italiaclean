import { useState, useEffect, useContext, createContext, type ReactNode } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAdminAuth } from '@/lib/adminAuth';
import { supabase } from '@/lib/supabase';
import {
  Layout, Menu, Avatar, Dropdown, Button, Badge,
  Spin, Typography, Space, Drawer, Popover,
} from 'antd';
import {
  LayoutDashboard, Zap, FileText, MessageSquare, Users, User,
  BarChart2, Settings, LogOut, Bell, Mail, CheckCircle2,
  TrendingUp, ChevronRight, Search, PanelLeftClose, PanelLeft,
  ClipboardList, Menu as MenuLucide,
} from 'lucide-react';
import { toast } from 'sonner';
import type { MenuProps } from 'antd';

const { Header, Sider } = Layout;
const { Text } = Typography;

// -- Brand colours -------------------------------------------------------------
const NAVY  = '#1F7A63';
const LIME  = '#1F7A63';
const LIME2 = '#7ab234';

// -- Icon wrapper — ensures Lucide icons render properly inside Ant Design Menu -
function MIcon({ icon: Icon, size = 15 }: { icon: React.ElementType; size?: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, flexShrink: 0 }}>
      <Icon size={size} strokeWidth={1.75} />
    </span>
  );
}

// -- Shared counts context ------------------------------------------------------
interface AdminCounts { pendingInstant: number; unreadContacts: number; newAdsLeads: number; pendingAdsBookings: number; }
const AdminCountsCtx = createContext<AdminCounts>({ pendingInstant: 0, unreadContacts: 0, newAdsLeads: 0, pendingAdsBookings: 0 });
export const useAdminCounts = () => useContext(AdminCountsCtx);

// -- Sidebar menu items ---------------------------------------------------------
const getMenuItems = (
  pendingInstant: number,
  unreadContacts: number,
  newAdsLeads: number,
  pendingAdsBookings: number,
): MenuProps['items'] => [
  {
    key: 'g-overview',
    label: 'OVERVIEW',
    type: 'group',
    children: [
      { key: '/admin/dashboard', icon: <MIcon icon={LayoutDashboard} />, label: 'Dashboard' },
    ],
  },
  {
    key: 'g-bookings',
    label: 'BOOKINGS',
    type: 'group',
    children: [
      {
        key: '/admin/instant-bookings',
        icon: <MIcon icon={Zap} />,
        label: (
          <span className="menu-label-row">
            Instant Bookings
            {pendingInstant > 0 && <Badge count={pendingInstant} size="small" style={{ backgroundColor: LIME }} />}
          </span>
        ),
      },
      { key: '/admin/quotes', icon: <MIcon icon={FileText} />, label: 'Quote Requests' },
    ],
  },
  {
    key: 'g-management',
    label: 'MANAGEMENT',
    type: 'group',
    children: [
      { key: '/admin/cleaners', icon: <MIcon icon={Users} />, label: 'Cleaners' },
      { key: '/admin/customers', icon: <MIcon icon={User} />, label: 'Customers' },
    ],
  },
  {
    key: 'g-ads',
    label: 'ADS LEADS',
    type: 'group',
    children: [
      {
        key: '/admin/ads-leads',
        icon: <MIcon icon={TrendingUp} />,
        label: (
          <span className="menu-label-row">
            Quote Leads
            {newAdsLeads > 0 && <Badge count={newAdsLeads} size="small" style={{ backgroundColor: '#EF4444' }} />}
          </span>
        ),
      },
      {
        key: '/admin/ads-bookings',
        icon: <MIcon icon={ClipboardList} />,
        label: (
          <span className="menu-label-row">
            Ads Bookings
            {pendingAdsBookings > 0 && <Badge count={pendingAdsBookings} size="small" style={{ backgroundColor: '#3B82F6' }} />}
          </span>
        ),
      },
    ],
  },
  {
    key: 'g-marketing',
    label: 'MARKETING',
    type: 'group',
    children: [
      { key: '/admin/subscribers', icon: <MIcon icon={Mail} />, label: 'Subscribers' },
    ],
  },
  {
    key: 'g-insights',
    label: 'INSIGHTS',
    type: 'group',
    children: [
      { key: '/admin/analytics', icon: <MIcon icon={BarChart2} />, label: 'Analytics' },
      {
        key: '/admin/contacts',
        icon: <MIcon icon={MessageSquare} />,
        label: (
          <span className="menu-label-row">
            Messages
            {unreadContacts > 0 && <Badge count={unreadContacts} size="small" style={{ backgroundColor: '#8B5CF6' }} />}
          </span>
        ),
      },
    ],
  },
  {
    key: 'g-system',
    label: 'SYSTEM',
    type: 'group',
    children: [
      { key: '/admin/settings', icon: <MIcon icon={Settings} />, label: 'Settings' },
    ],
  },
];

// -- Notification Popover -------------------------------------------------------
function NotificationPanel({
  pendingInstant, newAdsLeads, unreadContacts, pendingAdsBookings, onNavigate,
}: AdminCounts & { onNavigate: (path: string) => void }) {
  const total = pendingInstant + newAdsLeads + unreadContacts + pendingAdsBookings;

  const items = [
    pendingInstant > 0 && {
      icon: <Zap size={16} strokeWidth={1.75} />,
      color: '#1F7A63', bg: '#D1FAE5',
      text: `${pendingInstant} pending instant booking${pendingInstant > 1 ? 's' : ''}`,
      path: '/admin/instant-bookings',
    },
    newAdsLeads > 0 && {
      icon: <TrendingUp size={16} strokeWidth={1.75} />,
      color: '#E6A820', bg: '#FFF3D6',
      text: `${newAdsLeads} new ads lead${newAdsLeads > 1 ? 's' : ''}`,
      path: '/admin/ads-leads',
    },
    pendingAdsBookings > 0 && {
      icon: <ClipboardList size={16} strokeWidth={1.75} />,
      color: '#2563EB', bg: '#DBEAFE',
      text: `${pendingAdsBookings} pending ads booking${pendingAdsBookings > 1 ? 's' : ''}`,
      path: '/admin/ads-bookings',
    },
    unreadContacts > 0 && {
      icon: <MessageSquare size={16} strokeWidth={1.75} />,
      color: '#7C3AED', bg: '#EDE9FE',
      text: `${unreadContacts} unread message${unreadContacts > 1 ? 's' : ''}`,
      path: '/admin/contacts',
    },
  ].filter(Boolean) as { icon: ReactNode; color: string; bg: string; text: string; path: string }[];

  return (
    <div style={{ width: 300 }}>
      {/* Header */}
      <div style={{ padding: '14px 16px 10px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: 8 }}>
        <Text strong style={{ fontSize: 14 }}>Notifications</Text>
        {total > 0 && <Badge count={total} style={{ backgroundColor: '#EF4444' }} />}
      </div>

      {/* Body */}
      {items.length === 0 ? (
        <div style={{ padding: '28px 16px', textAlign: 'center' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}>
            <CheckCircle2 size={36} color="#1F7A63" strokeWidth={1.5} />
          </div>
          <Text type="secondary" style={{ fontSize: 13 }}>All caught up — no pending items!</Text>
        </div>
      ) : (
        <div>
          {items.map((n, i) => (
            <div
              key={i}
              onClick={() => onNavigate(n.path)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '11px 16px', cursor: 'pointer',
                borderBottom: i < items.length - 1 ? '1px solid #F9FAFB' : 'none',
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = '#F9FAFB')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <div style={{
                width: 36, height: 36, borderRadius: '50%', flexShrink: 0,
                background: n.bg, color: n.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {n.icon}
              </div>
              <Text style={{ fontSize: 13, flex: 1, lineHeight: '1.4' }}>{n.text}</Text>
              <ChevronRight size={14} color="#D1D5DB" strokeWidth={2} />
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div style={{ padding: '10px 16px', borderTop: '1px solid #F3F4F6', textAlign: 'center' }}>
        <Text
          style={{ fontSize: 12, color: LIME2, cursor: 'pointer', fontWeight: 600 }}
          onClick={() => onNavigate('/admin/dashboard')}
        >
          Go to Dashboard
        </Text>
      </div>
    </div>
  );
}

// -- Top Bar --------------------------------------------------------------------
interface TopBarProps { title: string; subtitle?: string; }

function TopBar({ title, subtitle }: TopBarProps) {
  const navigate = useNavigate();
  const { pendingInstant, unreadContacts, newAdsLeads, pendingAdsBookings } = useAdminCounts();
  const { user, logout } = useAdminAuth();
  const totalNotifications = pendingInstant + unreadContacts + newAdsLeads + pendingAdsBookings;
  const [notifOpen, setNotifOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'info',
      label: (
        <div style={{ padding: '4px 0' }}>
          <Text strong style={{ display: 'block', fontSize: 14 }}>{user?.full_name || 'Admin'}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{user?.email}</Text>
        </div>
      ),
      disabled: true,
    },
    { type: 'divider' },
    {
      key: 'role',
      label: (
        <span style={{
          display: 'inline-block', padding: '2px 10px', borderRadius: 20,
          background: '#D1FAE5', color: '#1F7A63', fontSize: 11, fontWeight: 700,
        }}>
          {user?.role?.toUpperCase() || 'ADMIN'}
        </span>
      ),
      disabled: true,
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogOut size={14} strokeWidth={1.75} />,
      label: 'Sign out',
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <Header style={{
      padding: '0 20px 0 24px',
      background: '#fff',
      borderBottom: '1px solid #F3F4F6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 64,
      lineHeight: 'normal',          // ? fixed: was '64px' which caused crop
      position: 'sticky',
      top: 0,
      zIndex: 40,
      boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
      overflow: 'visible',
    }}>
      {/* Left: title + subtitle */}
      <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 2 }}>
        <Text strong style={{ fontSize: 17, display: 'block', lineHeight: 1.3, color: NAVY, margin: 0 }}>
          {title}
        </Text>
        {subtitle && (
          <Text type="secondary" style={{ fontSize: 12, display: 'block', lineHeight: 1.2, margin: 0 }}>
            {subtitle}
          </Text>
        )}
      </div>

      {/* Right: search + bell + avatar */}
      <Space size={4} style={{ flexShrink: 0 }}>
        <Button
          type="text"
          icon={<Search size={16} strokeWidth={1.75} />}
          style={{ width: 36, height: 36, borderRadius: 8, color: '#6B7280', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
        />

        <Popover
          content={
            <NotificationPanel
              pendingInstant={pendingInstant}
              newAdsLeads={newAdsLeads}
              unreadContacts={unreadContacts}
              pendingAdsBookings={pendingAdsBookings}
              onNavigate={(path) => { navigate(path); setNotifOpen(false); }}
            />
          }
          trigger="click"
          open={notifOpen}
          onOpenChange={setNotifOpen}
          placement="bottomRight"
          arrow={false}
          overlayStyle={{ padding: 0 }}
          overlayInnerStyle={{ borderRadius: 12, padding: 0, boxShadow: '0 8px 32px rgba(0,0,0,0.12)' }}
        >
          <Badge count={totalNotifications} size="small" style={{ backgroundColor: '#EF4444' }} offset={[-2, 2]}>
            <Button
              type="text"
              icon={<Bell size={17} strokeWidth={1.75} />}
              style={{
                width: 36, height: 36, borderRadius: 8,
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                color: totalNotifications > 0 ? NAVY : '#6B7280',
                background: totalNotifications > 0 ? '#FFF3D6' : undefined,
              }}
            />
          </Badge>
        </Popover>

        <Dropdown menu={{ items: userMenuItems }} trigger={['click']} placement="bottomRight">
          <div
            style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', padding: '4px 8px', borderRadius: 8, transition: 'background 0.15s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#F3F4F6')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <Avatar size={32} style={{ backgroundColor: '#D1FAE5', color: '#1F7A63', fontWeight: 700, fontSize: 13 }}>
              {user?.full_name?.charAt(0)?.toUpperCase() || 'A'}
            </Avatar>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, gap: 2 }}>
              <Text strong style={{ fontSize: 13, display: 'block', color: NAVY }}>
                {user?.full_name?.split(' ')[0] || 'Admin'}
              </Text>
              <Text type="secondary" style={{ fontSize: 10, display: 'block' }}>
                {user?.role || 'admin'}
              </Text>
            </div>
          </div>
        </Dropdown>
      </Space>
    </Header>
  );
}

// -- Sidebar Content ------------------------------------------------------------
function SidebarContent({
  collapsed, setCollapsed, pendingInstant, unreadContacts, newAdsLeads, pendingAdsBookings,
  location, onMenuClick, user, isMobile,
}: {
  collapsed: boolean; setCollapsed: (v: boolean) => void;
  pendingInstant: number; unreadContacts: number; newAdsLeads: number; pendingAdsBookings: number;
  location: { pathname: string }; onMenuClick: MenuProps['onClick'];
  user: any; isMobile: boolean;
}) {
  const navigate = useNavigate();
  const { logout } = useAdminAuth();
  const isCollapsed = collapsed && !isMobile;

  const handleLogout = async () => {
    await logout();
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'info',
      label: (
        <div>
          <Text strong style={{ display: 'block' }}>{user?.full_name || 'Admin'}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{user?.email}</Text>
        </div>
      ),
      disabled: true,
    },
    { type: 'divider' },
    {
      key: 'logout',
      icon: <LogOut size={14} strokeWidth={1.75} />,
      label: 'Sign out',
      danger: true,
      onClick: handleLogout,
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', background: '#fff' }}>

      {/* -- Logo / Header -- */}
      <div style={{
        height: 64, background: NAVY, flexShrink: 0,
        display: 'flex', alignItems: 'center',
        justifyContent: isCollapsed ? 'center' : 'space-between',
        padding: isCollapsed ? '0' : '0 14px 0 18px',
      }}>
        {isCollapsed ? (
          <button
            onClick={() => setCollapsed(false)}
            title="Expand sidebar"
            style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'rgba(142,198,63,0.18)',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: LIME, transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = 'rgba(142,198,63,0.28)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'rgba(142,198,63,0.18)')}
          >
            <PanelLeft size={20} strokeWidth={1.75} />
          </button>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'rgba(142,198,63,0.18)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                <img src="/logo.png" alt="Italia Clean" style={{ height: 22, objectFit: 'contain' }} />
              </div>
              <div>
                <Text style={{ fontSize: 15, fontWeight: 700, color: '#fff', display: 'block', lineHeight: '1.2' }}>
                  Fresh<span style={{ color: LIME }}>+</span>
                </Text>
                <Text style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)', display: 'block' }}>
                  Admin Portal
                </Text>
              </div>
            </div>

            {!isMobile && (
              <button
                onClick={() => setCollapsed(true)}
                title="Collapse sidebar"
                style={{
                  width: 30, height: 30, borderRadius: 8,
                  background: 'rgba(255,255,255,0.08)',
                  border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'rgba(255,255,255,0.65)',
                  transition: 'background 0.2s, color 0.2s', flexShrink: 0,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.16)'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = 'rgba(255,255,255,0.65)'; }}
              >
                <PanelLeftClose size={16} strokeWidth={1.75} />
              </button>
            )}
          </>
        )}
      </div>

      {/* -- Navigation -- */}
      <div style={{
        flex: 1, overflowY: 'auto', overflowX: 'hidden',
        scrollbarWidth: 'thin', scrollbarColor: '#E5E7EB transparent',
        background: '#fff',
      }}>
        <style>{`
          /* -- Expanded menu -- */
          .fp-menu .ant-menu-item-group-title {
            font-size: 10px !important;
            font-weight: 700 !important;
            letter-spacing: 0.08em !important;
            color: #9CA3AF !important;
            padding: 16px 20px 4px !important;
            overflow: hidden !important;
            white-space: nowrap !important;
          }
          .fp-menu .ant-menu-item {
            margin: 1px 8px !important;
            width: calc(100% - 16px) !important;
            border-radius: 8px !important;
            height: 38px !important;
            line-height: 38px !important;
            font-size: 13.5px !important;
            display: flex !important;
            align-items: center !important;
          }
          .fp-menu .ant-menu-item:hover { background: #F3F9EC !important; color: ${LIME2} !important; }
          .fp-menu .ant-menu-item-selected { background: #EDF7DC !important; color: ${LIME2} !important; font-weight: 600 !important; }

          /* -- Collapsed sidebar -- */
          .fp-menu.ant-menu-inline-collapsed .ant-menu-item-group-title {
            display: none !important;
          }
          .fp-menu.ant-menu-inline-collapsed .ant-menu-item-group {
            border-top: 1px solid #F3F4F6 !important;
            padding-top: 4px !important;
            margin-top: 2px !important;
          }
          .fp-menu.ant-menu-inline-collapsed .ant-menu-item-group:first-child {
            border-top: none !important;
            padding-top: 0 !important;
            margin-top: 0 !important;
          }
          .fp-menu.ant-menu-inline-collapsed .ant-menu-item {
            margin: 2px 6px !important;
            width: calc(100% - 12px) !important;
            padding: 0 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            border-radius: 8px !important;
            height: 44px !important;
            line-height: 44px !important;
          }
          /* Hide text, show icon */
          .fp-menu.ant-menu-inline-collapsed .ant-menu-title-content {
            display: none !important;
          }
          /* Icon span (MIcon wrapper) */
          .fp-menu.ant-menu-inline-collapsed .ant-menu-item > span:first-child,
          .fp-menu.ant-menu-inline-collapsed .ant-menu-item .ant-menu-item-icon {
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            margin: 0 !important;
            line-height: 1 !important;
            font-size: 0 !important;
          }
          .fp-menu.ant-menu-inline-collapsed .ant-menu-item > span:first-child svg,
          .fp-menu.ant-menu-inline-collapsed .ant-menu-item .ant-menu-item-icon svg {
            width: 18px !important;
            height: 18px !important;
            display: block !important;
          }
          /* -- Shared -- */
          .menu-label-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
          }
        `}</style>
        <Menu
          className="fp-menu"
          mode="inline"
          inlineCollapsed={isCollapsed}
          selectedKeys={[location.pathname]}
          items={getMenuItems(pendingInstant, unreadContacts, newAdsLeads, pendingAdsBookings)}
          onClick={onMenuClick}
          style={{ border: 'none', padding: '4px 0 12px' }}
        />
      </div>

      {/* -- User Section -- */}
      <div style={{
        borderTop: '1px solid #F3F4F6', background: '#FAFAFA', flexShrink: 0,
        padding: isCollapsed ? '10px 0' : '10px 12px',
        display: 'flex', justifyContent: isCollapsed ? 'center' : 'flex-start',
      }}>
        <Dropdown menu={{ items: userMenuItems }} trigger={['click']} placement="topLeft">
          <div
            style={{
              display: 'flex', alignItems: 'center', gap: isCollapsed ? 0 : 10,
              cursor: 'pointer', padding: isCollapsed ? '6px' : '6px 8px',
              borderRadius: 10, transition: 'background 0.15s',
              width: isCollapsed ? 'auto' : '100%',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#F3F4F6')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >
            <Avatar size={32} style={{ backgroundColor: '#1F7A63', color: LIME, fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
              {user?.full_name?.charAt(0)?.toUpperCase() || 'A'}
            </Avatar>
            {!isCollapsed && (
              <div style={{ overflow: 'hidden', flex: 1 }}>
                <Text strong style={{ fontSize: 13, display: 'block', lineHeight: '1.3', color: NAVY }}>
                  {user?.full_name || 'Admin'}
                </Text>
                <Text type="secondary" style={{ fontSize: 11, display: 'block' }} ellipsis>
                  {user?.email}
                </Text>
              </div>
            )}
          </div>
        </Dropdown>
      </div>
    </div>
  );
}

// -- Main Admin Layout ----------------------------------------------------------
interface AdminLayoutProps { children: React.ReactNode; }

export default function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading } = useAdminAuth();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [pendingInstant, setPendingInstant] = useState(0);
  const [unreadContacts, setUnreadContacts] = useState(0);
  const [newAdsLeads, setNewAdsLeads] = useState(0);
  const [pendingAdsBookings, setPendingAdsBookings] = useState(0);
  const { user } = useAdminAuth();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => { setMobileDrawerOpen(false); }, [location.pathname]);

  useEffect(() => {
    if (!isAuthenticated) return;
    const fetchCounts = async () => {
      try {
        const [{ count: pending }, { count: unread }, { count: newLeads }, { count: pendingAds }] = await Promise.all([
          supabase.from('instant_bookings').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
          supabase.from('contact_messages').select('id', { count: 'exact', head: true }).eq('status', 'unread'),
          supabase.from('ads_leads').select('id', { count: 'exact', head: true }).eq('status', 'new'),
          supabase.from('ads_bookings').select('id', { count: 'exact', head: true }).eq('status', 'pending'),
        ]);
        setPendingInstant(pending || 0);
        setUnreadContacts(unread || 0);
        setNewAdsLeads(newLeads || 0);
        setPendingAdsBookings(pendingAds || 0);
      } catch {}
    };
    fetchCounts();
  }, [isAuthenticated, location.pathname]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) navigate('/admin/login');
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F9FAFB' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: 48, height: 48, borderRadius: 14, background: NAVY,
            display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px',
          }}>
            <img src="/logo.png" alt="Italia Clean" style={{ height: 28, objectFit: 'contain' }} />
          </div>
          <Spin size="large" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return null;

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    navigate(key);
    if (isMobile) setMobileDrawerOpen(false);
  };

  const counts = { pendingInstant, unreadContacts, newAdsLeads, pendingAdsBookings };
  const totalNotifications = pendingInstant + unreadContacts + newAdsLeads + pendingAdsBookings;

  const sidebarProps = {
    collapsed, setCollapsed, pendingInstant, unreadContacts, newAdsLeads, pendingAdsBookings,
    location, onMenuClick: handleMenuClick, user, isMobile,
  };

  return (
    <AdminCountsCtx.Provider value={counts}>
      <Layout style={{ minHeight: '100vh', background: '#F9FAFB' }}>

        {/* Desktop Sidebar */}
        {!isMobile && (
          <Sider
            trigger={null} collapsible collapsed={collapsed}
            width={255} collapsedWidth={72}
            style={{
              background: '#fff', borderRight: '1px solid #F0F0F0',
              height: '100vh', position: 'fixed', left: 0, top: 0, bottom: 0,
              zIndex: 50, boxShadow: '2px 0 8px rgba(0,0,0,0.04)',
            }}
          >
            <SidebarContent {...sidebarProps} />
          </Sider>
        )}

        {/* Mobile Drawer */}
        {isMobile && (
          <Drawer
            placement="left" open={mobileDrawerOpen}
            onClose={() => setMobileDrawerOpen(false)}
            width={264}
            styles={{ body: { padding: 0, overflow: 'hidden' }, header: { display: 'none' } }}
            closable={false}
          >
            <SidebarContent {...sidebarProps} />
          </Drawer>
        )}

        {/* Main content area */}
        <Layout style={{
          marginLeft: isMobile ? 0 : (collapsed ? 72 : 255),
          transition: 'margin-left 0.22s cubic-bezier(0.2, 0, 0, 1)',
          background: '#F9FAFB', minHeight: '100vh',
        }}>
          {/* Mobile top nav */}
          {isMobile && (
            <Header style={{
              padding: '0 16px', background: '#fff',
              borderBottom: '1px solid #F3F4F6',
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              height: 56, lineHeight: 'normal',
              position: 'sticky', top: 0, zIndex: 40,
              boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
            }}>
              <Space size={8}>
                <Button
                  type="text"
                  icon={<MenuLucide size={18} strokeWidth={1.75} />}
                  onClick={() => setMobileDrawerOpen(true)}
                  style={{ width: 36, height: 36, borderRadius: 8, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 28, height: 28, borderRadius: 8, background: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <img src="/logo.png" alt="" style={{ height: 16, objectFit: 'contain' }} />
                  </div>
                  <Text strong style={{ fontSize: 15, color: NAVY }}>
                    Fresh<span style={{ color: LIME }}>+</span>
                  </Text>
                </div>
              </Space>

              <Badge count={totalNotifications} size="small" style={{ backgroundColor: '#EF4444' }} offset={[-2, 2]}>
                <Button
                  type="text"
                  icon={<Bell size={18} strokeWidth={1.75} />}
                  style={{
                    width: 36, height: 36, borderRadius: 8,
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    color: totalNotifications > 0 ? NAVY : '#6B7280',
                    background: totalNotifications > 0 ? '#FFF3D6' : undefined,
                  }}
                />
              </Badge>
            </Header>
          )}

          {/* Page content */}
          {children}
        </Layout>
      </Layout>
    </AdminCountsCtx.Provider>
  );
}

export { TopBar };
