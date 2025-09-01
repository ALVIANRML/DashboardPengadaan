import React, { useContext, useState } from 'react';
import {
  AppstoreOutlined,
  FileDoneOutlined,
  FileImageOutlined,
} from '@ant-design/icons';
import { Layout, Menu, Grid } from 'antd';
import { AppContext } from '../context/AppContext';
import LogoPtpn from '../assets/img/PTPN-4.png';
import '../assets/css/sider.css';

const { Sider } = Layout;
const { useBreakpoint } = Grid;

const SideBar = ({ collapsed, setCollapsed }) => {
  const { handleRoute, route } = useContext(AppContext);
  const screens = useBreakpoint();

  // Tentukan lebar dinamis tergantung ukuran layar
  const getSiderWidth = () => {
    if (screens.xxl) return 240;
    if (screens.xl) return 220;
    if (screens.lg) return 200;
    return 80; // collapsed pada ukuran kecil
  };

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={(value) => setCollapsed(value)}
      collapsedWidth={80}
      width={getSiderWidth()}
      breakpoint="lg"
      onBreakpoint={(broken) => {
        if (broken) setCollapsed(true);
      }}
      style={{
        backgroundColor: '#d1fae5',
        position: 'fixed',
        left: 0,
        top: 0,
        height: '100vh',
        zIndex: 1200,
        transition: 'all 0.3s ease',
      }}
      theme="light"
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'start',
          padding: '16px',
          gap: 10,
        }}
      >
        <img
          src={LogoPtpn}
          alt="Company Logo"
          style={{
            width: '40px',
            height: '40px',
            marginBottom: '8px',
          }}
        />
        {!collapsed && (
          <h3
            style={{
              color: '#065f46',
              fontSize: '14px',
              margin: 0,
              textAlign: 'left',
              fontWeight: 'bold',
            }}
          >
            Dashboard <br />
            Pengadaan Vendor
          </h3>
        )}
      </div>

      <Menu
        style={{
          height: '100%',
          backgroundColor: '#d1fae5',
          padding: 10,
          width: '100%',
          fontSize: 17,
          color: '#065f46',
        }}
        theme="light"
        mode="inline"
        onClick={(e) => handleRoute(e.key)}
        defaultSelectedKeys={[route]}
        selectedKeys={[route]}
        items={[
          {
            key: 'Dashboardrupa',
            icon: <AppstoreOutlined style={{ color: '#065f46' }} />,
            label: 'Dashboard Utama',
          },
          {
            key: 'dashboardUtama',
            icon: <FileImageOutlined style={{ color: '#065f46' }} />,
            label: 'Rupa',
          },
          {
            key: 'Dashboardsla',
            icon: <FileDoneOutlined style={{ color: '#065f46' }} />,
            label: 'SLA',
          },
        ]}
      />
    </Sider>
  );
};

export default SideBar;
