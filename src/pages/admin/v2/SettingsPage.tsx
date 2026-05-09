import { useState } from 'react';
import AdminLayout, { TopBar } from '@/components/admin/AdminLayout';
import { Card, Tabs, Form, Input, Button, Switch, Avatar, Tag, Space, Typography, Divider, List, message } from 'antd';
import { SettingOutlined, UserOutlined, BellOutlined, LockOutlined, MailOutlined, SaveOutlined, PlusOutlined, EditOutlined } from '@ant-design/icons';

const { Text, Title } = Typography;

const MOCK_TEAM = [
  { id: '1', name: 'Italia Clean Admin', email: 'italiacleann@gmail.com', role: 'admin' },
];

export default function SettingsPage() {
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      message.success('Settings saved successfully');
    }, 800);
  };

  const roleColors: Record<string, string> = { admin: 'red', manager: 'blue', dispatcher: 'green', cleaner: 'orange' };

  const tabItems = [
    {
      key: 'general',
      label: <Space><SettingOutlined /> General</Space>,
      children: (
        <Card style={{ borderRadius: 12 }}>
          <Form layout="vertical" initialValues={{ businessName: 'Italia Clean Cleaning', businessEmail: 'italiacleann@gmail.com', timezone: 'Europe/Rome' }}>
            <Form.Item label="Business Name" name="businessName"><Input size="large" /></Form.Item>
            <Form.Item label="Business Email" name="businessEmail"><Input size="large" /></Form.Item>
            <Form.Item label="Timezone" name="timezone"><Input size="large" disabled /></Form.Item>
            <Button type="primary" icon={<SaveOutlined />} onClick={handleSave} loading={isSaving} style={{ background: '#1F7A63', borderColor: '#1F7A63' }}>Save Changes</Button>
          </Form>
        </Card>
      ),
    },
    {
      key: 'notifications',
      label: <Space><BellOutlined /> Notifications</Space>,
      children: (
        <Card style={{ borderRadius: 12 }}>
          <Space direction="vertical" size={20} style={{ width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><Text strong style={{ display: 'block' }}>Email Notifications</Text><Text type="secondary" style={{ fontSize: 13 }}>Receive booking confirmations via email</Text></div>
              <Switch defaultChecked />
            </div>
            <Divider style={{ margin: 0 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><Text strong style={{ display: 'block' }}>SMS Notifications</Text><Text type="secondary" style={{ fontSize: 13 }}>Receive alerts via SMS</Text></div>
              <Switch defaultChecked />
            </div>
            <Divider style={{ margin: 0 }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div><Text strong style={{ display: 'block' }}>Sound Alerts</Text><Text type="secondary" style={{ fontSize: 13 }}>Play sound on new bookings</Text></div>
              <Switch />
            </div>
          </Space>
        </Card>
      ),
    },
    {
      key: 'team',
      label: <Space><UserOutlined /> Team</Space>,
      children: (
        <Card title="Team Members" extra={<Button type="primary" icon={<PlusOutlined />} size="small" style={{ background: '#1F7A63', borderColor: '#1F7A63' }}>Add Member</Button>} style={{ borderRadius: 12 }}>
          <List
            dataSource={MOCK_TEAM}
            renderItem={member => (
              <List.Item actions={[<Button type="text" icon={<EditOutlined />} size="small" key="edit" />]}>
                <List.Item.Meta
                  avatar={<Avatar style={{ backgroundColor: '#D1FAE5', color: '#1F7A63' }}>{member.name[0]}</Avatar>}
                  title={member.name}
                  description={<><Text type="secondary">{member.email}</Text><br /><Tag color={roleColors[member.role]} style={{ marginTop: 4 }}>{member.role.toUpperCase()}</Tag></>}
                />
              </List.Item>
            )}
          />
        </Card>
      ),
    },
    {
      key: 'security',
      label: <Space><LockOutlined /> Security</Space>,
      children: (
        <Card style={{ borderRadius: 12 }}>
          <Form layout="vertical">
            <Form.Item label="Current Password"><Input.Password size="large" /></Form.Item>
            <Form.Item label="New Password"><Input.Password size="large" /></Form.Item>
            <Form.Item label="Confirm Password"><Input.Password size="large" /></Form.Item>
            <Button type="primary" style={{ background: '#1F7A63', borderColor: '#1F7A63' }}>Update Password</Button>
          </Form>
          <Divider />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div><Text strong style={{ display: 'block' }}>Two-Factor Authentication</Text><Text type="secondary" style={{ fontSize: 13 }}>Add an extra layer of security</Text></div>
            <Button>Enable 2FA</Button>
          </div>
        </Card>
      ),
    },
  ];

  return (
    <AdminLayout>
      <TopBar title="Settings" subtitle="Manage your business settings" />
      <div style={{ padding: 24 }}>
        <Tabs items={tabItems} defaultActiveKey="general" />
      </div>
    </AdminLayout>
  );
}
