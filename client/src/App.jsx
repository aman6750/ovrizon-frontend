import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Container, Box, Button, Avatar, useTheme, useMediaQuery, IconButton, Drawer, List, ListItem, ListItemText, Divider } from '@mui/material'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Menu, Close } from '@mui/icons-material'
import './App.css'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import ServicesPage from './pages/ServicesPage'
import IndustriesPage from './pages/IndustriesPage'
import TestimonialsPage from './pages/TestimonialsPage'
import PortfolioPage from './pages/PortfolioPage'
import CareersPage from './pages/CareersPage'
import InsightsPage from './pages/InsightsPage'
import ContactPage from './pages/ContactPage'
import Footer from './components/Footer'
import logo from './data/Ovrizon.png'

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Industries', path: '/industries' },
  { name: 'Clients', path: '/testimonials' },
  { name: 'Our Work', path: '/portfolio' },
  { name: 'Careers', path: '/careers' },
  { name: 'Insights', path: '/insights' }
]

function App() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const drawer = (
    <Box sx={{ width: 280, height: '100%', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar
          src={logo}
          alt="Ovrizon Technologies"
          sx={{ 
            width: 50, 
            height: 50,
            border: '3px solid white',
            boxShadow: '0 4px 20px rgba(255, 255, 255, 0.3)'
          }}
        />
        <Box>
          <Typography variant="h6" sx={{ color: 'white', fontWeight: 700 }}>
            Ovrizon Technologies
          </Typography>
          <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.8)' }}>
            Pvt. Ltd.
          </Typography>
        </Box>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />
      <List sx={{ px: 2, py: 2 }}>
        {navItems.map((item) => (
          <ListItem 
            key={item.name}
            component={Link}
            to={item.path}
            onClick={handleDrawerToggle}
            sx={{
              borderRadius: 2,
              mb: 1,
              background: location.pathname === item.path ? 'rgba(255,255,255,0.2)' : 'transparent',
              '&:hover': {
                background: 'rgba(255,255,255,0.1)',
                transform: 'translateX(5px)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            <ListItemText 
              primary={item.name}
              sx={{ 
                color: 'white',
                '& .MuiListItemText-primary': {
                  fontWeight: location.pathname === item.path ? 600 : 400
                }
              }}
            />
          </ListItem>
        ))}
        <ListItem sx={{ mt: 2 }}>
          <Button 
            component={Link}
            to="/contact"
            variant="contained"
            fullWidth
            sx={{
              background: 'rgba(255,255,255,0.2)',
              color: 'white',
              fontWeight: 600,
              py: 1.5,
              borderRadius: 2,
              border: '1px solid rgba(255,255,255,0.3)',
              '&:hover': {
                background: 'rgba(255,255,255,0.3)',
                transform: 'translateY(-2px)'
              },
              transition: 'all 0.3s ease'
            }}
          >
            Book a 15 min Call
          </Button>
        </ListItem>
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', flexDirection: 'column' }}>
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <AppBar 
          position="fixed" 
          color="default" 
          elevation={0}
          sx={{
            background: scrolled 
              ? 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)' 
              : 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(102, 126, 234, 0.1) 50%, rgba(118, 75, 162, 0.1) 100%)',
            backdropFilter: 'blur(20px)',
            borderBottom: scrolled 
              ? '1px solid rgba(102, 126, 234, 0.2)' 
              : '1px solid rgba(102, 126, 234, 0.1)',
            boxShadow: scrolled 
              ? '0 8px 32px rgba(102, 126, 234, 0.15)' 
              : '0 4px 20px rgba(102, 126, 234, 0.1)',
            transition: 'all 0.3s ease',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)',
              zIndex: -1
            }
          }}
        >
          <Container maxWidth="lg">
            <Toolbar sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              py: 1,
              minHeight: '80px'
            }}>
              {/* Logo Section - Left Side */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300 }}
                style={{ display: 'flex', alignItems: 'center' }}
              >
                <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 2 }}>
                  <motion.div
                    animate={{ 
                      rotate: [0, 5, -5, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 6, 
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <Avatar
                      src={logo}
                      alt="Ovrizon Technologies"
                      sx={{ 
                        width: 55, 
                        height: 55,
                        border: '3px solid #667eea',
                        boxShadow: scrolled 
                          ? '0 4px 20px rgba(102, 126, 234, 0.3)' 
                          : '0 8px 30px rgba(102, 126, 234, 0.4)',
                        '&:hover': {
                          boxShadow: '0 8px 30px rgba(102, 126, 234, 0.6)',
                          transform: 'rotate(5deg)'
                        },
                        transition: 'all 0.3s ease'
                      }}
                    />
                  </motion.div>
                  <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
                    <motion.div
                      animate={{ 
                        background: [
                          'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                          'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                          'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        ]
                      }}
                      transition={{ duration: 8, repeat: Infinity }}
                    >
                      <Typography 
                        variant="h6" 
                        sx={{ 
                          fontWeight: 700,
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                          WebkitTextFillColor: 'transparent',
                          fontSize: { xs: '1rem', md: '1.3rem' },
                          textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                        }}
                      >
                        Ovrizon Technologies
                      </Typography>
                    </motion.div>
                    <Typography 
                      variant="caption" 
                      sx={{ 
                        color: 'text.secondary',
                        fontSize: '0.8rem',
                        fontWeight: 500
                      }}
                    >
                      Pvt. Ltd.
                    </Typography>
                  </Box>
                </Link>
              </motion.div>

              {/* Navigation Menu - Center */}
              <Box sx={{ 
                display: { xs: 'none', lg: 'flex' }, 
                gap: 1,
                alignItems: 'center'
              }}>
                <AnimatePresence>
                  {navItems.map((item, index) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      whileHover={{ y: -2 }}
                    >
                      <Button 
                        component={Link} 
                        to={item.path}
                        color="primary"
                        sx={{ 
                          fontWeight: location.pathname === item.path ? 600 : 500,
                          position: 'relative',
                          px: 2,
                          py: 1,
                          borderRadius: 2,
                          '&:hover': {
                            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                            transform: 'translateY(-2px)',
                            '&::after': {
                              width: '100%'
                            }
                          },
                          '&::after': {
                            content: '""',
                            position: 'absolute',
                            bottom: 0,
                            left: '50%',
                            width: location.pathname === item.path ? '100%' : '0%',
                            height: '2px',
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            transform: 'translateX(-50%)',
                            transition: 'width 0.3s ease'
                          },
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {item.name}
                      </Button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </Box>

              {/* Right Side - CTA Button & Mobile Menu */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {/* CTA Button */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                >
                  <Button 
                    component={Link} 
                    to="/contact" 
                    variant="contained"
                    sx={{
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      fontWeight: 600,
                      px: 3,
                      py: 1.5,
                      borderRadius: 3,
                      boxShadow: scrolled 
                        ? '0 4px 20px rgba(102, 126, 234, 0.3)' 
                        : '0 8px 30px rgba(102, 126, 234, 0.4)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                        boxShadow: '0 12px 40px rgba(102, 126, 234, 0.6)',
                        transform: 'translateY(-3px)'
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {isMobile ? 'Contact' : 'Book a 15 min Call'}
                  </Button>
                </motion.div>

                {/* Mobile Menu Button */}
                {isMobile && (
                  <IconButton
                    color="inherit"
                    aria-label="open drawer"
                    edge="start"
                    onClick={handleDrawerToggle}
                    sx={{ 
                      color: '#667eea',
                      background: 'rgba(102, 126, 234, 0.1)',
                      '&:hover': {
                        background: 'rgba(102, 126, 234, 0.2)',
                        transform: 'scale(1.1)'
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <motion.div
                      animate={{ rotate: mobileOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {mobileOpen ? <Close /> : <Menu />}
                    </motion.div>
                  </IconButton>
                )}
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </motion.div>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 280,
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Spacer for fixed navbar */}
      <Box sx={{ height: 80 }} />

      <Container sx={{ flex: 1, py: 4 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Container>

      <Footer />
    </Box>
  )
}

export default App
