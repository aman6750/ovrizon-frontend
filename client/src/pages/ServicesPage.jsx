import { Grid, Card, CardContent, Typography, Box, Container } from '@mui/material'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import WebIcon from '@mui/icons-material/Language'
import CloudIcon from '@mui/icons-material/Cloud'
import TipsAndUpdatesIcon from '@mui/icons-material/TipsAndUpdates'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import SchoolIcon from '@mui/icons-material/School'

const services = [
  { 
    icon: WebIcon, 
    title: 'Web Development', 
    description: 'Scalable websites & apps',
    color: '#667eea',
    features: ['React/Next.js', 'Node.js', 'Responsive Design']
  },
  { 
    icon: CloudIcon, 
    title: 'Cloud Solutions', 
    description: 'Secure hosting & migration',
    color: '#f093fb',
    features: ['AWS/Azure', 'DevOps', 'Scalability']
  },
  { 
    icon: TipsAndUpdatesIcon, 
    title: 'IT Consulting', 
    description: 'Strategy & tech expertise',
    color: '#4facfe',
    features: ['Digital Strategy', 'Tech Audit', 'Implementation']
  },
  { 
    icon: SmartToyIcon, 
    title: 'AI & Automation', 
    description: 'Smarter processes for efficiency',
    color: '#43e97b',
    features: ['Machine Learning', 'Process Automation', 'AI Integration']
  },
  { 
    icon: SchoolIcon, 
    title: 'Internships & Training', 
    description: 'Online programs for college students',
    color: '#fa709a',
    features: ['Mentorship', 'Hands-on Projects', 'Career Guidance']
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
}

export default function ServicesPage() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '4rem' }}
      >
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
          Our Services
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          Comprehensive IT solutions tailored to drive your business forward
        </Typography>
      </motion.div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <Grid container spacing={4}>
          {services.map(({ icon: Icon, title, description, color, features }, index) => (
            <Grid item xs={12} sm={6} md={4} key={title}>
              <motion.div variants={cardVariants}>
                <motion.div
                  whileHover={{ 
                    y: -10,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Card 
                    sx={{ 
                      height: '100%',
                      background: `linear-gradient(135deg, ${color}15 0%, ${color}05 100%)`,
                      border: `2px solid ${color}30`,
                      borderRadius: 3,
                      overflow: 'hidden',
                      position: 'relative',
                      '&:hover': {
                        boxShadow: `0 20px 40px ${color}30`,
                        border: `2px solid ${color}60`
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 4,
                        background: `linear-gradient(90deg, ${color}, ${color}80)`
                      }}
                    />
                    
                    <CardContent sx={{ p: 3 }}>
                      <motion.div
                        animate={{ 
                          rotate: [0, 5, -5, 0],
                          scale: [1, 1.1, 1]
                        }}
                        transition={{ 
                          duration: 4, 
                          repeat: Infinity,
                          delay: index * 0.5
                        }}
                        style={{ display: 'inline-block' }}
                      >
                        <Icon 
                          sx={{ 
                            fontSize: 48, 
                            color: color,
                            mb: 2
                          }} 
                        />
                      </motion.div>
                      
                      <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
                        {title}
                      </Typography>
                      
                      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                        {description}
                      </Typography>

                      <Box sx={{ mt: 2 }}>
                        {features.map((feature, idx) => (
                          <motion.div
                            key={feature}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + idx * 0.1 }}
                          >
                            <Typography 
                              variant="body2" 
                              sx={{ 
                                color: color,
                                fontWeight: 500,
                                mb: 0.5,
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1
                              }}
                            >
                              <Box 
                                sx={{ 
                                  width: 6, 
                                  height: 6, 
                                  borderRadius: '50%', 
                                  bgcolor: color 
                                }} 
                              />
                              {feature}
                            </Typography>
                          </motion.div>
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Container>
  )
}


