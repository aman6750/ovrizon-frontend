import { useEffect, useState } from 'react'
import { Grid, Card, CardContent, Typography, Chip, Stack, Container, Box, Button, Avatar } from '@mui/material'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Work, 
  LocationOn, 
  Schedule, 
  TrendingUp, 
  School,
  Code,
  Cloud,
  SmartToy,
  Business
} from '@mui/icons-material'
import axios from 'axios'

const mockJobs = [
  {
    _id: '1',
    title: 'Senior React Developer',
    location: 'Pune, India',
    type: 'Full-time',
    description: 'Lead development of modern web applications using React, Node.js, and cloud technologies. Mentor junior developers and drive technical decisions.',
    requirements: ['5+ years React experience', 'Node.js expertise', 'Cloud platforms (AWS/Azure)', 'Team leadership'],
    color: '#667eea',
    icon: Code,
    salary: '₹8-15 LPA',
    experience: '5-8 years'
  },
  {
    _id: '2',
    title: 'Cloud Solutions Architect',
    location: 'Remote',
    type: 'Full-time',
    description: 'Design and implement scalable cloud architectures. Lead migration projects and optimize cloud costs for enterprise clients.',
    requirements: ['AWS/Azure certification', 'Kubernetes expertise', 'DevOps practices', 'Enterprise experience'],
    color: '#4facfe',
    icon: Cloud,
    salary: '₹12-20 LPA',
    experience: '6-10 years'
  },
  {
    _id: '3',
    title: 'AI/ML Engineer',
    location: 'Bangalore, India',
    type: 'Full-time',
    description: 'Develop machine learning models and AI solutions for business automation. Work with data science teams on predictive analytics.',
    requirements: ['Python/TensorFlow', 'Machine Learning', 'Data Science', 'Model deployment'],
    color: '#43e97b',
    icon: SmartToy,
    salary: '₹10-18 LPA',
    experience: '4-7 years'
  },
  {
    _id: '4',
    title: 'Business Analyst',
    location: 'Mumbai, India',
    type: 'Full-time',
    description: 'Analyze business processes and requirements. Bridge gap between technical teams and stakeholders for successful project delivery.',
    requirements: ['Business analysis', 'Requirements gathering', 'Stakeholder management', 'Process improvement'],
    color: '#f093fb',
    icon: Business,
    salary: '₹6-12 LPA',
    experience: '3-6 years'
  },
  {
    _id: '5',
    title: 'DevOps Engineer',
    location: 'Hyderabad, India',
    type: 'Full-time',
    description: 'Implement CI/CD pipelines and infrastructure automation. Ensure high availability and performance of production systems.',
    requirements: ['Docker/Kubernetes', 'CI/CD pipelines', 'Infrastructure as Code', 'Monitoring tools'],
    color: '#fa709a',
    icon: TrendingUp,
    salary: '₹8-16 LPA',
    experience: '4-8 years'
  },
  {
    _id: '6',
    title: 'Internship Program',
    location: 'Multiple Locations',
    type: 'Internship',
    description: '6-month intensive program for college students. Learn modern technologies through hands-on projects and mentorship.',
    requirements: ['Computer Science background', 'Basic programming', 'Eagerness to learn', 'Team collaboration'],
    color: '#ff6b6b',
    icon: School,
    salary: 'Stipend + Certificate',
    experience: '0-2 years'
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

export default function CareersPage() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  useEffect(() => {
    // Try to fetch from API, fallback to mock data
    axios.get(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/jobs`)
      .then(r => setJobs(r.data))
      .catch(() => setJobs(mockJobs))
      .finally(() => setLoading(false))
  }, [])

  return (
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '4rem' }}
      >
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
          Join Our Team
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          Build the future of technology with us. Explore exciting career opportunities and grow your skills.
        </Typography>
      </motion.div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <Grid container spacing={4}>
          {jobs.map((job, index) => (
            <Grid item xs={12} md={6} key={job._id}>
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
                      background: `linear-gradient(135deg, ${job.color}10 0%, ${job.color}05 100%)`,
                      border: `2px solid ${job.color}20`,
                      borderRadius: 3,
                      overflow: 'hidden',
                      position: 'relative',
                      '&:hover': {
                        boxShadow: `0 20px 40px ${job.color}30`,
                        border: `2px solid ${job.color}60`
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
                        background: `linear-gradient(90deg, ${job.color}, ${job.color}80)`
                      }}
                    />
                    
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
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
                          <Avatar 
                            sx={{ 
                              bgcolor: job.color,
                              width: 56,
                              height: 56,
                              mr: 2
                            }}
                          >
                            <job.icon sx={{ fontSize: 28 }} />
                          </Avatar>
                        </motion.div>
                        <Box sx={{ flex: 1 }}>
                          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: job.color }}>
                            {job.title}
                          </Typography>
                          <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                            <Chip 
                              icon={<LocationOn />}
                              label={job.location} 
                              size="small"
                              sx={{ bgcolor: `${job.color}20`, color: job.color }}
                            />
                            <Chip 
                              icon={<Schedule />}
                              label={job.type} 
                              size="small"
                              sx={{ bgcolor: `${job.color}20`, color: job.color }}
                            />
                            <Chip 
                              label={job.salary} 
                              size="small"
                              sx={{ bgcolor: `${job.color}20`, color: job.color }}
                            />
                          </Stack>
                        </Box>
                      </Box>
                      
                      <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                        {job.description}
                      </Typography>

                      <Box sx={{ mb: 3 }}>
                        <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 600, color: job.color }}>
                          Key Requirements:
                        </Typography>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                          {job.requirements.map((req, idx) => (
                            <motion.div
                              key={req}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.5 + idx * 0.1 }}
                            >
                              <Chip
                                label={req}
                                size="small"
                                sx={{
                                  bgcolor: `${job.color}15`,
                                  color: job.color,
                                  fontWeight: 500,
                                  border: `1px solid ${job.color}30`
                                }}
                              />
                            </motion.div>
                          ))}
                        </Box>
                      </Box>

                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <Typography variant="body2" color="text.secondary">
                          Experience: {job.experience}
                        </Typography>
                        <Button 
                          variant="contained"
                          sx={{
                            bgcolor: job.color,
                            '&:hover': {
                              bgcolor: job.color,
                              filter: 'brightness(1.1)'
                            }
                          }}
                        >
                          Apply Now
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>

      {/* Benefits Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        style={{ marginTop: '4rem' }}
      >
        <Typography variant="h4" textAlign="center" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
          Why Work With Us?
        </Typography>
        <Grid container spacing={4}>
          {[
            { title: 'Flexible Work', description: 'Remote and hybrid options', icon: Work, color: '#667eea' },
            { title: 'Learning Budget', description: '₹50K annual learning allowance', icon: School, color: '#f093fb' },
            { title: 'Growth Opportunities', description: 'Clear career progression paths', icon: TrendingUp, color: '#4facfe' },
            { title: 'Modern Tech Stack', description: 'Work with cutting-edge technologies', icon: Code, color: '#43e97b' }
          ].map((benefit, index) => (
            <Grid item xs={12} sm={6} md={3} key={benefit.title}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card 
                  sx={{ 
                    textAlign: 'center',
                    p: 3,
                    background: `linear-gradient(135deg, ${benefit.color}10 0%, ${benefit.color}05 100%)`,
                    border: `2px solid ${benefit.color}20`,
                    borderRadius: 3,
                    '&:hover': {
                      boxShadow: `0 20px 40px ${benefit.color}30`,
                      border: `2px solid ${benefit.color}40`
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  <CardContent>
                    <motion.div
                      animate={{ 
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity,
                        delay: index * 0.5
                      }}
                    >
                      <benefit.icon sx={{ fontSize: 48, color: benefit.color, mb: 2 }} />
                    </motion.div>
                    <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                      {benefit.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {benefit.description}
                    </Typography>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </motion.div>
    </Container>
  )
}


