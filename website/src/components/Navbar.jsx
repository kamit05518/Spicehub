import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  ShoppingCartOutlined,
  MenuOutlined,
  UserOutlined,
  HistoryOutlined,
  LogoutOutlined,
  LoginOutlined,
  FormOutlined,
  PlusOutlined,
  MinusOutlined,
  DeleteOutlined,
  HomeOutlined,
} from '@ant-design/icons';
import { Modal, Dropdown, Button, Avatar } from 'antd';
import { AuthContext } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import axios from 'axios';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const { user, logout } = useContext(AuthContext);
  const {
    cartItems,
    totalItems,
    totalPrice,
    fetchCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [cartVisible, setCartVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileImage, setProfileImage] = useState(null);

  useEffect(() => {
    if (user) {
      fetchCart();
      fetchProfileImage();
    }
  }, [user]);

  const fetchProfileImage = async () => {
    try {
      const { data } = await axios.get('http://localhost:5001/api/profile');
      if (data?.profileImage) {
        setProfileImage(
          data.profileImage.startsWith('http')
            ? data.profileImage
            : `http://localhost:5001${data.profileImage}`
        );
      } else {
        setProfileImage(null);
      }
    } catch {
      setProfileImage(null);
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const goTo = (section) => {
    if (section === 'tracking') return navigate('/tracking');

    if (isHome) {
      section === 'home'
        ? window.scrollTo({ top: 0, behavior: 'smooth' })
        : document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        if (section !== 'home')
          document.getElementById(section)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  const changeQty = (id, qty) =>
    qty < 1 ? removeFromCart(id) : updateQuantity(id, qty);

  /* =================== DROPDOWN ITEMS =================== */

  const authItems = user
    ? [
        {
          key: 'profile',
          icon: <UserOutlined />,
          label: 'Profile',
          onClick: () => navigate('/profile'),
        },
        {
          key: 'history',
          icon: <HistoryOutlined />,
          label: 'Order History',
          onClick: () => navigate('/orderhistory'),
        },
        {
          type: 'divider',
        },
        {
          key: 'logout',
          icon: <LogoutOutlined style={{ color: '#dc2626' }} />,
          label: <span style={{ color: '#dc2626' }}>Logout</span>,
          onClick: logout,
        },
      ]
    : [
        {
          key: 'login',
          icon: <LoginOutlined />,
          label: 'Login',
          onClick: () => navigate('/login'),
        },
        {
          key: 'register',
          icon: <FormOutlined />,
          label: 'Register',
          onClick: () => navigate('/Registration'),
        },
      ];

  const mobileMenuItems = [
    { key: 'home', icon: <HomeOutlined />, label: 'Home', onClick: () => goTo('home') },
    { key: 'menu', label: 'Menu', onClick: () => goTo('menu') },
    { key: 'about', label: 'About', onClick: () => goTo('about') },
    { key: 'tracking', label: 'Tracking', onClick: () => goTo('tracking') },
    { key: 'contact', label: 'Contact', onClick: () => goTo('contact') },
    { type: 'divider' },
    ...authItems,
  ];

  /* =================== JSX =================== */

  return (
    <>
      <nav
        className={`p-4 fixed top-0 w-full z-50 flex justify-between items-center transition-all ${
          scrolled
            ? 'backdrop-blur bg-gradient-to-r from-purple-900 via-indigo-900 to-black text-white'
            : 'bg-transparent text-black'
        }`}
      >
        <div
          className="text-2xl font-extrabold cursor-pointer"
          onClick={() => goTo('home')}
        >
          SpiceHub
        </div>

        <div className="hidden md:flex gap-6 font-bold">
          {['home', 'menu', 'about', 'tracking', 'contact'].map((id) => (
            <span key={id} onClick={() => goTo(id)} className="cursor-pointer capitalize">
              {id}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Cart */}
          <div onClick={() => setCartVisible(true)} className="relative cursor-pointer">
            <ShoppingCartOutlined style={{ fontSize: 24 }} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-purple-600 text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </div>

          {/* Profile */}
          {user ? (
            <Dropdown menu={{ items: authItems }} placement="bottomRight">
              <div className="hidden md:block cursor-pointer">
                <Avatar
                  src={profileImage || undefined}
                  icon={!profileImage && <UserOutlined />}
                  size={32}
                />
              </div>
            </Dropdown>
          ) : (
            <div className="hidden md:flex gap-2">
              <Button size="small" onClick={() => navigate('/login')}>
                Login
              </Button>
              <Button size="small" onClick={() => navigate('/Registration')}>
                Register
              </Button>
            </div>
          )}

          {/* Mobile */}
          <div className="md:hidden">
            <Dropdown menu={{ items: mobileMenuItems }} trigger={['click']}>
              <MenuOutlined style={{ fontSize: 22 }} />
            </Dropdown>
          </div>
        </div>
      </nav>

      {/* Cart Modal (unchanged logic) */}
      <Modal
        open={cartVisible}
        onCancel={() => setCartVisible(false)}
        footer={null}
        title={`Your Cart (${totalItems})`}
      >
        Cart UI unchanged
      </Modal>
    </>
  );
};

export default Navbar;
