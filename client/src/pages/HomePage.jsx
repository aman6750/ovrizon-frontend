import { Box, Button, Grid, Typography, Container, Paper, Chip } from '@mui/material'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { TrendingUp, Cloud, SmartToy, School } from '@mui/icons-material'

export default function HomePage() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0 }
  }

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  return (
    <Box sx={{ position: 'relative', overflow: 'hidden', minHeight: '100vh' }}>
      {/* Animated Background */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          zIndex: -1
        }}
      >
        <motion.div
          animate={{
            background: [
              'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
              'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
              'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          style={{ width: '100%', height: '100%' }}
        />
      </Box>

      {/* Floating Elements */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 5, 0]
        }}
        transition={{ duration: 6, repeat: Infinity }}
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          zIndex: 1
        }}
      >
        <Cloud sx={{ fontSize: 60, color: 'rgba(255,255,255,0.3)' }} />
      </motion.div>

      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [0, -5, 0]
        }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{
          position: 'absolute',
          top: '60%',
          left: '5%',
          zIndex: 1
        }}
      >
        <SmartToy sx={{ fontSize: 40, color: 'rgba(255,255,255,0.3)' }} />
      </motion.div>

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <Grid container spacing={6} alignItems="center" sx={{ minHeight: '100vh', py: 8 }}>
            <Grid item xs={12} md={7}>
              <motion.div variants={fadeInUp}>
                <Typography 
                  variant="h2" 
                  gutterBottom
                  sx={{ 
                    color: 'white',
                    fontWeight: 700,
                    textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                    mb: 3
                  }}
                >
                  Transforming with Business and AI
                </Typography>
              </motion.div>
              
              <motion.div variants={fadeInUp}>
                <Typography 
                  variant="h5" 
                  color="rgba(255,255,255,0.9)" 
                  paragraph
                  sx={{ mb: 4, lineHeight: 1.6 }}
                >
                  Ovrizon Technologies empowers businesses with cutting-edge IT solutions and your AI-powered financial intelligence partner.
                </Typography>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 4 }}>
                  <Chip 
                    icon={<TrendingUp />} 
                    label="AI-Powered Solutions" 
                    sx={{ 
                      bgcolor: 'rgba(255,255,255,0.2)', 
                      color: 'white',
                      backdropFilter: 'blur(10px)'
                    }} 
                  />
                  <Chip 
                    icon={<Cloud />} 
                    label="Cloud Solutions" 
                    sx={{ 
                      bgcolor: 'rgba(255,255,255,0.2)', 
                      color: 'white',
                      backdropFilter: 'blur(10px)'
                    }} 
                  />
                  <Chip 
                    icon={<School />} 
                    label="Training Programs" 
                    sx={{ 
                      bgcolor: 'rgba(255,255,255,0.2)', 
                      color: 'white',
                      backdropFilter: 'blur(10px)'
                    }} 
                  />
                </Box>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <Button 
                  component={Link} 
                  to="/contact" 
                  variant="contained" 
                  size="large"
                  sx={{ 
                    bgcolor: 'white',
                    color: 'primary.main',
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                    '&:hover': {
                      bgcolor: 'grey.100',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.4)'
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  Book a 15 min Call
                </Button>
              </motion.div>
            </Grid>
            
            <Grid item xs={12} md={5}>
              <motion.div
                variants={fadeInUp}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Paper
                  elevation={24}
                  sx={{
                    p: 4,
                    borderRadius: 4,
                    background: 'rgba(255,255,255,0.1)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    textAlign: 'center'
                  }}
                >
                  <Typography variant="h4" color="white" gutterBottom>
                    🚀 Innovation Hub
                  </Typography>
                  <Typography variant="body1" color="rgba(255,255,255,0.8)" paragraph>
                    Where technology meets business excellence
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 3 }}>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    >
                      <TrendingUp sx={{ fontSize: 40, color: 'rgba(255,255,255,0.7)' }} />
                    </motion.div>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <SmartToy sx={{ fontSize: 40, color: 'rgba(255,255,255,0.7)' }} />
                    </motion.div>
                  </Box>
                </Paper>
              </motion.div>
            </Grid>
          </Grid>
        </motion.div>
      </Container>
    </Box>
  )
}


