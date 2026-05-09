import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Card, Typography, Space } from 'antd';
import {
  LockOutlined,
  MailOutlined,
  EyeOutlined,
  EyeInvisibleOutlined,
  ArrowRightOutlined,
  CheckCircleFilled,
  StarOutlined,
} from '@ant-design/icons';
import { toast } from 'sonner';
import { useAdminAuth } from '@/lib/adminAuth';

const { Title, Text } = Typography;

interface LoginFormValues {
  email: string;
  password: string;
}

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoading, isAuthenticated } = useAdminAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [form] = Form.useForm<LoginFormValues>();

  const onFinish = async (values: LoginFormValues) => {
    setIsSubmitting(true);
    try {
      const result = await login(values.email, values.password);
      if (result.success) {
        toast.success('Welcome back! Redirecting to dashboard...');
        setTimeout(() => navigate('/admin/dashboard'), 100);
      } else {
        toast.error(result.error || 'Invalid credentials. Please try again.');
      }
    } catch {
      toast.error('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && !isLoading) {
      navigate('/admin/dashboard');
    }
  }, [isAuthenticated, isLoading, navigate]);

  if (isLoading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #FFF3D6, #fff, #F0FDF4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 40,
              height: 40,
              margin: '0 auto 16px',
              border: '4px solid #D1FAE5',
              borderTop: '4px solid #1F7A63',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
            }}
          />
          <Text type="secondary">Loading...</Text>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #FFF3D6, #fff, #F0FDF4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background blurs */}
      <div
        style={{
          position: 'absolute',
          top: -160,
          right: -160,
          width: 320,
          height: 320,
          background: 'rgba(16, 185, 129, 0.15)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -160,
          left: -160,
          width: 320,
          height: 320,
          background: 'rgba(52, 211, 153, 0.15)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ width: '100%', maxWidth: 420, position: 'relative', zIndex: 1 }}>
        {/* Logo and Title */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              display: 'inline-flex',
              width: 64,
              height: 64,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #1F7A63, #1F7A63)',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 24px rgba(16, 185, 129, 0.3)',
              marginBottom: 16,
            }}
          >
            <StarOutlined style={{ color: '#fff', fontSize: 32 }} />
          </div>
          <Title level={2} style={{ marginBottom: 4 }}>Italia Clean Admin</Title>
          <Text type="secondary">Sign in to access your dashboard</Text>
        </div>

        {/* Login Card */}
        <Card
          style={{
            borderRadius: 16,
            boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
            border: 'none',
          }}
          styles={{ body: { padding: 32 } }}
        >
          <Form form={form} onFinish={onFinish} layout="vertical" size="large">
            <Form.Item
              name="email"
              label={<Text strong>Email Address</Text>}
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email' },
              ]}
            >
              <Input prefix={<MailOutlined style={{ color: '#9CA3AF' }} />} placeholder="Enter your email" />
            </Form.Item>

            <Form.Item
              name="password"
              label={<Text strong>Password</Text>}
              rules={[{ required: true, message: 'Password is required' }]}
            >
              <Input.Password
                prefix={<LockOutlined style={{ color: '#9CA3AF' }} />}
                iconRender={(visible) => (visible ? <EyeOutlined /> : <EyeInvisibleOutlined />)}
                placeholder="Enter your password"
              />
            </Form.Item>

            <Form.Item style={{ marginBottom: 0, marginTop: 8 }}>
              <Button
                type="primary"
                htmlType="submit"
                loading={isSubmitting}
                block
                style={{
                  height: 48,
                  fontSize: 16,
                  fontWeight: 600,
                  background: 'linear-gradient(135deg, #1F7A63, #1F7A63)',
                  border: 'none',
                  boxShadow: '0 4px 16px rgba(16, 185, 129, 0.3)',
                }}
              >
                {!isSubmitting && (
                  <Space>
                    Sign In
                    <ArrowRightOutlined />
                  </Space>
                )}
              </Button>
            </Form.Item>
          </Form>

        </Card>

        {/* Trust Badges */}
        <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center', gap: 24 }}>
          <Space size={6}>
            <CheckCircleFilled style={{ color: '#1F7A63', fontSize: 16 }} />
            <Text type="secondary" style={{ fontSize: 13 }}>Secure Login</Text>
          </Space>
          <Space size={6}>
            <CheckCircleFilled style={{ color: '#1F7A63', fontSize: 16 }} />
            <Text type="secondary" style={{ fontSize: 13 }}>256-bit Encryption</Text>
          </Space>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
