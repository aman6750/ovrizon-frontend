import { Card, CardContent, Grid, Typography, Avatar, Stack, Container, Box, Rating } from '@mui/material'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const testimonials = [
  { 
    name: 'Anika Sharma', 
    company: 'Finovate', 
    role: 'CTO',
    text: 'Ovrizon helped us scale our web platform reliably. Their expertise in React and cloud architecture was exceptional.',
    rating: 5,
    avatar: 'AS',
    color: '#667eea'
  },
  { 
    name: 'Rahul Verma', 
    company: 'MediCare', 
    role: 'Founder',
    text: 'Great cloud migration support and 24/7 uptime. Our healthcare platform has never been more stable.',
    rating: 5,
    avatar: 'RV',
    color: '#f093fb'
  },
  { 
    name: 'Priya Nair', 
    company: 'ShopKart', 
    role: 'CEO',
    text: 'Their AI-led insights improved our operations by 40%. The automation solutions are game-changing.',
    rating: 5,
    avatar: 'PN',
    color: '#4facfe'
  },
  { 
    name: 'Rajesh Kumar', 
    company: 'TechStart', 
    role: 'Founder',
    text: 'Outstanding mentorship program. Our team learned cutting-edge technologies and best practices.',
    rating: 5,
    avatar: 'RK',
    color: '#43e97b'
  },
  { 
    name: 'Sneha Patel', 
    company: 'DataFlow', 
    role: 'CTO',
    text: 'The consulting services helped us make informed technology decisions. ROI increased by 60%.',
    rating: 5,
    avatar: 'SP',
    color: '#fa709a'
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

export default function TestimonialsPage() {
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
          Trusted by growing startups and SMEs across India
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
          See what our clients say about our services and solutions
        </Typography>
      </motion.div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          breakpoints={{
            640: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          style={{ padding: '20px 0' }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={testimonial.name}>
              <motion.div variants={cardVariants}>
                <motion.div
                  whileHover={{ 
                    y: -10,
                    transition: { type: "spring", stiffness: 300 }
                  }}
                >
                  <Card 
                    sx={{ 
                      height: '100%',
                      background: `linear-gradient(135deg, ${testimonial.color}10 0%, ${testimonial.color}05 100%)`,
                      border: `2px solid ${testimonial.color}20`,
                      borderRadius: 3,
                      overflow: 'hidden',
                      position: 'relative',
                      '&:hover': {
                        boxShadow: `0 20px 40px ${testimonial.color}30`,
                        border: `2px solid ${testimonial.color}40`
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
                        background: `linear-gradient(90deg, ${testimonial.color}, ${testimonial.color}80)`
                      }}
                    />
                    
                    <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Avatar 
                          sx={{ 
                            bgcolor: testimonial.color,
                            width: 56,
                            height: 56,
                            fontSize: '1.2rem',
                            fontWeight: 600,
                            mr: 2
                          }}
                        >
                          {testimonial.avatar}
                        </Avatar>
                        <Box>
                          <Typography variant="h6" fontWeight={600}>
                            {testimonial.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {testimonial.role}, {testimonial.company}
                          </Typography>
                        </Box>
                      </Box>
                      
                      <Rating 
                        value={testimonial.rating} 
                        readOnly 
                        sx={{ mb: 2, color: testimonial.color }}
                      />
                      
                      <Typography 
                        variant="body1" 
                        sx={{ 
                          flexGrow: 1,
                          fontStyle: 'italic',
                          lineHeight: 1.6,
                          position: 'relative',
                          '&::before': {
                            content: '"',
                            fontSize: '3rem',
                            color: testimonial.color,
                            position: 'absolute',
                            top: -10,
                            left: -5,
                            opacity: 0.3
                          }
                        }}
                      >
                        {testimonial.text}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </motion.div>
    </Container>
  )
}


