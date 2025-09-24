import { Grid, Card, CardContent, CardActions, Button, Typography, CardMedia, Container, Box, Chip } from '@mui/material'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { TrendingUp, Visibility, Code, Cloud } from '@mui/icons-material'

const projects = [
  { 
    title: 'Fintech Dashboard', 
    description: 'Analytics & reporting for SMEs with real-time data visualization and AI-powered insights',
    image: 'https://picsum.photos/seed/fin/600/400',
    tech: ['React', 'Node.js', 'MongoDB'],
    color: '#667eea',
    stats: '40% ROI increase'
  },
  { 
    title: 'Healthcare Portal', 
    description: 'Patient records & telemedicine platform with secure data management and video consultations',
    image: 'https://picsum.photos/seed/health/600/400',
    tech: ['React', 'Express', 'PostgreSQL'],
    color: '#f093fb',
    stats: '10K+ patients served'
  },
  { 
    title: 'E-commerce Platform', 
    description: 'Full-stack marketplace with advanced search, payment integration, and inventory management',
    image: 'https://picsum.photos/seed/shop/600/400',
    tech: ['Next.js', 'Stripe', 'Redis'],
    color: '#4facfe',
    stats: '500K+ transactions'
  },
  { 
    title: 'AI Analytics Suite', 
    description: 'Machine learning platform for business intelligence with predictive analytics and automation',
    image: 'https://picsum.photos/seed/ai/600/400',
    tech: ['Python', 'TensorFlow', 'AWS'],
    color: '#43e97b',
    stats: '95% accuracy rate'
  },
  { 
    title: 'Cloud Migration', 
    description: 'Enterprise cloud transformation with microservices architecture and DevOps implementation',
    image: 'https://picsum.photos/seed/cloud/600/400',
    tech: ['Docker', 'Kubernetes', 'Azure'],
    color: '#fa709a',
    stats: '60% cost reduction'
  },
  { 
    title: 'Mobile Banking App', 
    description: 'Secure mobile banking solution with biometric authentication and real-time notifications',
    image: 'https://picsum.photos/seed/mobile/600/400',
    tech: ['React Native', 'Firebase', 'Blockchain'],
    color: '#ff6b6b',
    stats: '1M+ downloads'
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

export default function PortfolioPage() {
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
          Our Work
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          Innovative solutions that drive business growth and digital transformation
        </Typography>
      </motion.div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <Grid container spacing={4}>
          {projects.map((project, index) => (
            <Grid item xs={12} sm={6} md={4} key={project.title}>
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
                      background: `linear-gradient(135deg, ${project.color}08 0%, ${project.color}03 100%)`,
                      border: `2px solid ${project.color}20`,
                      borderRadius: 3,
                      overflow: 'hidden',
                      position: 'relative',
                      '&:hover': {
                        boxShadow: `0 20px 40px ${project.color}30`,
                        border: `2px solid ${project.color}40`,
                        '& .project-image': {
                          transform: 'scale(1.1)'
                        }
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                      <CardMedia 
                        component="img" 
                        height="200" 
                        image={project.image} 
                        alt={project.title}
                        className="project-image"
                        sx={{ 
                          transition: 'transform 0.3s ease',
                          objectFit: 'cover'
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: `linear-gradient(135deg, ${project.color}40 0%, ${project.color}20 100%)`,
                          opacity: 0,
                          transition: 'opacity 0.3s ease',
                          '&:hover': {
                            opacity: 1
                          }
                        }}
                      />
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 16,
                          right: 16,
                          display: 'flex',
                          gap: 1
                        }}
                      >
                        <Chip 
                          icon={<TrendingUp />}
                          label={project.stats}
                          size="small"
                          sx={{ 
                            bgcolor: 'rgba(255,255,255,0.9)',
                            color: project.color,
                            fontWeight: 600
                          }}
                        />
                      </Box>
                    </Box>
                    
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, mb: 1 }}>
                        {project.title}
                      </Typography>
                      
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                        {project.description}
                      </Typography>

                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                        {project.tech.map((tech) => (
                          <Chip
                            key={tech}
                            label={tech}
                            size="small"
                            sx={{
                              bgcolor: `${project.color}20`,
                              color: project.color,
                              fontWeight: 500,
                              border: `1px solid ${project.color}40`
                            }}
                          />
                        ))}
                      </Box>
                    </CardContent>
                    
                    <CardActions sx={{ p: 3, pt: 0 }}>
                      <Button 
                        size="small" 
                        variant="contained"
                        sx={{
                          bgcolor: project.color,
                          '&:hover': {
                            bgcolor: project.color,
                            filter: 'brightness(1.1)'
                          }
                        }}
                        startIcon={<Visibility />}
                      >
                        View Project
                      </Button>
                      <Button 
                        size="small" 
                        variant="outlined"
                        sx={{
                          borderColor: project.color,
                          color: project.color,
                          '&:hover': {
                            borderColor: project.color,
                            bgcolor: `${project.color}10`
                          }
                        }}
                        startIcon={<Code />}
                      >
                        Case Study
                      </Button>
                    </CardActions>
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


