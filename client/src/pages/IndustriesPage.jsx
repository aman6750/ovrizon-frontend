import { Grid, Card, CardContent, Typography, Container, Box, Chip } from '@mui/material'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  RocketLaunch, 
  Business, 
  Home, 
  LocalHospital, 
  ShoppingCart,
  School,
  AccountBalance,
  Engineering
} from '@mui/icons-material'

const industries = [
  { 
    name: 'Startups', 
    icon: RocketLaunch,
    description: 'Accelerating innovation with scalable tech solutions',
    color: '#667eea',
    features: ['MVP Development', 'Tech Stack Selection', 'Growth Hacking'],
    stats: '50+ startups launched'
  },
  { 
    name: 'SMEs', 
    icon: Business,
    description: 'Digital transformation for growing businesses',
    color: '#f093fb',
    features: ['Process Automation', 'Cloud Migration', 'Data Analytics'],
    stats: '100+ SMEs transformed'
  },
  { 
    name: 'Real Estate', 
    icon: Home,
    description: 'Property management and virtual tours',
    color: '#4facfe',
    features: ['Property Portals', 'VR Tours', 'CRM Systems'],
    stats: '500+ properties managed'
  },
  { 
    name: 'Healthcare', 
    icon: LocalHospital,
    description: 'Telemedicine and patient management systems',
    color: '#43e97b',
    features: ['Telemedicine', 'EHR Systems', 'AI Diagnostics'],
    stats: '10K+ patients served'
  },
  { 
    name: 'E-commerce', 
    icon: ShoppingCart,
    description: 'Online marketplaces and payment solutions',
    color: '#fa709a',
    features: ['Marketplace Development', 'Payment Integration', 'Inventory Management'],
    stats: '1M+ transactions processed'
  },
  { 
    name: 'Education', 
    icon: School,
    description: 'Learning management and online platforms',
    color: '#ff6b6b',
    features: ['LMS Development', 'Virtual Classrooms', 'Student Analytics'],
    stats: '25K+ students enrolled'
  },
  { 
    name: 'Finance', 
    icon: AccountBalance,
    description: 'Fintech solutions and banking systems',
    color: '#4ecdc4',
    features: ['Digital Banking', 'Payment Gateways', 'Risk Management'],
    stats: '500K+ financial transactions'
  },
  { 
    name: 'Manufacturing', 
    icon: Engineering,
    description: 'IoT and automation for industrial processes',
    color: '#45b7d1',
    features: ['IoT Integration', 'Process Automation', 'Quality Control'],
    stats: '30% efficiency increase'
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
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: { 
    opacity: 1, 
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 100
    }
  }
}

export default function IndustriesPage() {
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
          Industries We Serve
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          Tailored technology solutions across diverse sectors and business verticals
        </Typography>
      </motion.div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <Grid container spacing={4}>
          {industries.map((industry, index) => (
            <Grid item xs={12} sm={6} md={4} key={industry.name}>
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
                      background: `linear-gradient(135deg, ${industry.color}10 0%, ${industry.color}05 100%)`,
                      border: `2px solid ${industry.color}20`,
                      borderRadius: 3,
                      overflow: 'hidden',
                      position: 'relative',
                      '&:hover': {
                        boxShadow: `0 20px 40px ${industry.color}30`,
                        border: `2px solid ${industry.color}60`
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
                        background: `linear-gradient(90deg, ${industry.color}, ${industry.color}80)`
                      }}
                    />
                    
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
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
                        >
                          <industry.icon 
                            sx={{ 
                              fontSize: 40, 
                              color: industry.color,
                              mr: 2
                            }} 
                          />
                        </motion.div>
                        <Box>
                          <Typography variant="h5" sx={{ fontWeight: 600, color: industry.color }}>
                            {industry.name}
                          </Typography>
                          <Chip 
                            label={industry.stats}
                            size="small"
                            sx={{
                              bgcolor: `${industry.color}20`,
                              color: industry.color,
                              fontWeight: 500,
                              mt: 0.5
                            }}
                          />
                        </Box>
                      </Box>
                      
                      <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                        {industry.description}
                      </Typography>

                      <Box sx={{ mt: 2 }}>
                        {industry.features.map((feature, idx) => (
                          <motion.div
                            key={feature}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + idx * 0.1 }}
                          >
                            <Typography 
                              variant="body2" 
                              sx={{ 
                                color: industry.color,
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
                                  bgcolor: industry.color 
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


