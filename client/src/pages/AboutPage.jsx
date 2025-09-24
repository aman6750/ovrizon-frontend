import { Box, Typography, Container, Grid, Card, CardContent, Avatar, Stack } from '@mui/material'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { TrendingUp, Groups, EmojiEvents, Support } from '@mui/icons-material'

const stats = [
  { icon: TrendingUp, value: '150+', label: 'Projects Completed', color: '#667eea' },
  { icon: Groups, value: '50+', label: 'Happy Clients', color: '#f093fb' },
  { icon: EmojiEvents, value: '5+', label: 'Years Experience', color: '#4facfe' },
  { icon: Support, value: '24/7', label: 'Support Available', color: '#43e97b' }
]

const team = [
  { name: 'Aman Yadav', role: 'CEO & Founder', avatar: 'AY', color: '#667eea' },
  { name: 'Tech Team', role: 'Development Experts', avatar: 'TT', color: '#f093fb' },
  { name: 'AI Specialists', role: 'Machine Learning', avatar: 'AI', color: '#4facfe' }
]

export default function AboutPage() {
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
    <Container maxWidth="lg" sx={{ py: 8 }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{ textAlign: 'center', marginBottom: '4rem' }}
      >
        <Typography variant="h3" gutterBottom sx={{ fontWeight: 700, mb: 2 }}>
          About Ovrizon Technologies
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto', lineHeight: 1.6 }}>
          Empowering businesses with cutting-edge technology solutions and AI-driven innovation
        </Typography>
      </motion.div>

      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <Grid container spacing={6} sx={{ mb: 8 }}>
          <Grid item xs={12} md={6}>
            <motion.div variants={fadeInUp}>
              <Typography variant="h4" gutterBottom sx={{ fontWeight: 600, mb: 3 }}>
                Our Story
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.8, mb: 3 }}>
                Ovrizon Technologies Pvt. Ltd. is an IT solutions company helping startups, SMEs, and enterprises thrive in the digital era. From web development and cloud hosting to AI-driven financial tools, we deliver solutions that drive growth.
              </Typography>
              <Typography variant="body1" color="text.secondary" paragraph sx={{ lineHeight: 1.8 }}>
                Founded with a vision to bridge the gap between technology and business success, we combine technical expertise with deep industry knowledge to create solutions that not only meet current needs but anticipate future challenges.
              </Typography>
            </motion.div>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <motion.div variants={fadeInUp}>
              <Card 
                sx={{ 
                  p: 4,
                  background: 'linear-gradient(135deg, #667eea10 0%, #667eea05 100%)',
                  border: '2px solid #667eea20',
                  borderRadius: 3
                }}
              >
                <Typography variant="h5" gutterBottom sx={{ fontWeight: 600, color: '#667eea' }}>
                  Our Mission
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                  To democratize access to advanced technology solutions, enabling businesses of all sizes to compete and thrive in the digital economy through innovative, scalable, and cost-effective IT solutions.
                </Typography>
              </Card>
            </motion.div>
          </Grid>
        </Grid>

        {/* Stats Section */}
        <motion.div variants={fadeInUp}>
          <Typography variant="h4" textAlign="center" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
            Our Impact
          </Typography>
          <Grid container spacing={4} sx={{ mb: 8 }}>
            {stats.map((stat, index) => (
              <Grid item xs={6} md={3} key={stat.label}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card 
                    sx={{ 
                      textAlign: 'center',
                      p: 3,
                      background: `linear-gradient(135deg, ${stat.color}10 0%, ${stat.color}05 100%)`,
                      border: `2px solid ${stat.color}20`,
                      borderRadius: 3,
                      '&:hover': {
                        boxShadow: `0 20px 40px ${stat.color}30`,
                        border: `2px solid ${stat.color}40`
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
                        <stat.icon sx={{ fontSize: 48, color: stat.color, mb: 2 }} />
                      </motion.div>
                      <Typography variant="h3" sx={{ fontWeight: 700, color: stat.color, mb: 1 }}>
                        {stat.value}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" fontWeight={500}>
                        {stat.label}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>

        {/* Team Section */}
        <motion.div variants={fadeInUp}>
          <Typography variant="h4" textAlign="center" gutterBottom sx={{ fontWeight: 600, mb: 4 }}>
            Our Team
          </Typography>
          <Grid container spacing={4} justifyContent="center">
            {team.map((member, index) => (
              <Grid item xs={12} sm={6} md={4} key={member.name}>
                <motion.div
                  whileHover={{ y: -10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card 
                    sx={{ 
                      textAlign: 'center',
                      p: 3,
                      background: `linear-gradient(135deg, ${member.color}10 0%, ${member.color}05 100%)`,
                      border: `2px solid ${member.color}20`,
                      borderRadius: 3,
                      '&:hover': {
                        boxShadow: `0 20px 40px ${member.color}30`,
                        border: `2px solid ${member.color}40`
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <CardContent>
                      <Avatar 
                        sx={{ 
                          width: 80, 
                          height: 80, 
                          mx: 'auto', 
                          mb: 2,
                          bgcolor: member.color,
                          fontSize: '1.5rem',
                          fontWeight: 600
                        }}
                      >
                        {member.avatar}
                      </Avatar>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                        {member.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {member.role}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </motion.div>
      </motion.div>
    </Container>
  )
}


