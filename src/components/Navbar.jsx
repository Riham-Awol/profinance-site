import { useState } from 'react';
import { Button, Drawer, Grid, Layout, Menu } from 'antd';
import { DollarOutlined, MenuOutlined } from '@ant-design/icons';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const { Header } = Layout;

const menuItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Contact', path: '/contact' },
].map(({ label, path }) => ({ key: path, label: <Link to={path}>{label}</Link> }));

export default function Navbar() {
  const { pathname } = useLocation();
  const isDesktop = Grid.useBreakpoint().md;
  const [open, setOpen] = useState(false);

  return (
    <Header className="navbar">
      <Link to="/" className="navbar-logo">
        <DollarOutlined className="navbar-logo-icon" />
        ProFinance
      </Link>

      {isDesktop ? (
        <Menu className="navbar-menu" mode="horizontal" selectedKeys={[pathname]} items={menuItems} />
      ) : (
        <>
          <Button
            type="text"
            size="large"
            icon={<MenuOutlined />}
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          />
          <Drawer title="ProFinance" width={280} open={open} onClose={() => setOpen(false)}>
            <Menu
              className="navbar-menu"
              mode="vertical"
              selectedKeys={[pathname]}
              items={menuItems}
              onClick={() => setOpen(false)}
            />
          </Drawer>
        </>
      )}
    </Header>
  );
}
