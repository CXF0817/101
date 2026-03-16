import { useState } from 'react'
import { Layout, Menu, ConfigProvider, theme } from 'antd'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import './App.css'

// 导入模块组件
import PersonnelManagement from './components/PersonnelManagement/PersonnelManagement'
import FinancialManagement from './components/FinancialManagement/FinancialManagement'
import WarehouseManagement from './components/WarehouseManagement/WarehouseManagement'

const { Header, Sider, Content } = Layout

function App() {
  const [collapsed, setCollapsed] = useState(false)
  
  const { token: { colorBgContainer } } = theme.useToken()

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1890ff',
        },
      }}
    >
      <Router>
        <Layout style={{ minHeight: '100vh' }}>
          <Sider
            collapsible
            collapsed={collapsed}
            onCollapse={(value) => setCollapsed(value)}
          >
            <div className="logo" />
            <Menu
              theme="dark"
              mode="inline"
              defaultSelectedKeys={['1']}
              items={[
                {
                  key: '1',
                  icon: <span>👥</span>,
                  label: <Link to="/personnel">人员管理</Link>,
                },
                {
                  key: '2',
                  icon: <span>💰</span>,
                  label: <Link to="/financial">财务管理</Link>,
                },
                {
                  key: '3',
                  icon: <span>📦</span>,
                  label: <Link to="/warehouse">仓储管理</Link>,
                },
              ]}
            />
          </Sider>
          <Layout>
            <Header style={{ padding: 0, background: colorBgContainer }}>
              <div style={{ color: 'white', padding: '0 24px', lineHeight: '64px', fontSize: '18px', fontWeight: 'bold' }}>
                企业管理系统
              </div>
            </Header>
            <Content
              style={{
                margin: '24px 16px',
                padding: 24,
                minHeight: 280,
                background: colorBgContainer,
              }}
            >
              <Routes>
                <Route path="/personnel" element={<PersonnelManagement />} />
                <Route path="/financial" element={<FinancialManagement />} />
                <Route path="/warehouse" element={<WarehouseManagement />} />
                <Route path="/" element={<PersonnelManagement />} />
              </Routes>
            </Content>
          </Layout>
        </Layout>
      </Router>
    </ConfigProvider>
  )
}

export default App