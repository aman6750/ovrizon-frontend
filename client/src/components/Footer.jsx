import { Box, Container, Grid, Link as MuiLink, Typography, IconButton } from '@mui/material'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import TwitterIcon from '@mui/icons-material/Twitter'
import InstagramIcon from '@mui/icons-material/Instagram'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'grey.100', py: 4, mt: 'auto' }}>
      <Container>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={4}>
            <Typography variant="subtitle1" fontWeight={700}>Ovrizon Technologies Pvt. Ltd.</Typography>
            <Typography variant="body2" color="text.secondary">Email: amanyadav6750@gmail.com</Typography>
            <Typography variant="body2" color="text.secondary">Phone: +91 9151361649</Typography>
            <Typography variant="body2" color="text.secondary">Address: Lucknow, Uttar Pradesh, India</Typography>
          </Grid>
          <Grid item xs={12} md={4}>
            <Grid container spacing={1}>
              <Grid item>
                <MuiLink component={Link} to="/careers">Career</MuiLink>
              </Grid>
              <Grid item>
                <MuiLink component={Link} to="/insights">Insights</MuiLink>
              </Grid>
              <Grid item>
                <MuiLink component={Link} to="/contact">Contact</MuiLink>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} md={4} textAlign={{ xs: 'left', md: 'right' }}>
            <IconButton aria-label="LinkedIn" href="https://linkedin.com" target="_blank">
              <LinkedInIcon />
            </IconButton>
            <IconButton aria-label="Twitter" href="https://twitter.com" target="_blank">
              <TwitterIcon />
            </IconButton>
            <IconButton aria-label="Instagram" href="https://instagram.com" target="_blank">
              <InstagramIcon />
            </IconButton>
          </Grid>
        </Grid>
        <Typography variant="caption" color="text.secondary" display="block" mt={2}>
          © {new Date().getFullYear()} Ovrizon Technologies Pvt. Ltd. All rights reserved.
        </Typography>
      </Container>
    </Box>
  )
}





