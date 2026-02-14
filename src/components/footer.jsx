import React from 'react';
import { Box, Container, Grid, Typography, Link, Divider } from '@mui/material';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

export default function Footer() {
   return (
      <Box
      className='card-container'
         component="footer"
         sx={{
            py: 3,
            px: 2,
            margin:"20px auto 20px auto",
         }}
      >
         <Container maxWidth="xl">
            <Grid container spacing={2} sx={{ mb: 2, display:"flex", justifyContent:"space-between" }}>
               <Grid xs={12} sm={4}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                     About
                  </Typography>
                  <Link href="#" color="inherit" underline="none">
                     <Typography variant="body2">Company Info</Typography>
                  </Link>
               </Grid>
               <Grid xs={12} sm={4}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                     Support
                  </Typography>
                  <Link href="#" color="inherit" underline="none">
                     <Typography variant="body2">Contact Us</Typography>
                  </Link>
               </Grid>
               <Grid xs={12} sm={4}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                     Follow
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                     <FacebookIcon />
                     <TwitterIcon />
                     <LinkedInIcon />
                  </Box>
               </Grid>
            </Grid>
            <Divider />
            <Typography variant="body2" color="textSecondary" sx={{ mt: 2, textAlign: 'center' }}>
               © 2025 AD KORA. All rights reserved.
            </Typography>
         </Container>
      </Box>
   );
}