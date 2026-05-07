import { Box, Typography, TextField, Button, Link, Stack, Divider } from "@mui/material"

const Footer = () => {
  return (
    <Box sx={{ backgroundColor: "#252641", py: 10, px: 3, textAlign: "center", width: "100%" }}>

      {/* Logo + Virtual Class */}
      <Stack direction="row" alignItems="center" justifyContent="center" gap={4} mb={10}>
        <Stack direction="row" alignItems="center" gap={2}>
          <Box sx={{ 
            width: 54, 
            height: 54, 
            border: "3px solid #49BBBD", 
            transform: "rotate(45deg)", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "center",
            borderRadius: "12px"
          }}>
            <Typography sx={{ 
              color: "#fff", 
              fontSize: 14, 
              fontWeight: 800, 
              transform: "rotate(-45deg)",
              letterSpacing: 1
            }}>
              TOTC
            </Typography>
          </Box>
        </Stack>
        <Divider orientation="vertical" flexItem sx={{ borderColor: "#626381", borderRightWidth: 1.5, height: 50, my: 'auto' }} />
        <Typography sx={{ color: "#fff", fontSize: 20, fontWeight: 600, textAlign: 'left', lineHeight: 1.3 }}>
          Virtual Class<br />for Zoom
        </Typography>
      </Stack>

      {/* Newsletter */}
      <Typography sx={{ color: "#fff", fontSize: 24, fontWeight: 500, mb: 4 }}>
        Subscribe to get our Newsletter
      </Typography>
      <Stack 
        direction="row" 
        justifyContent="center" 
        sx={{ 
          maxWidth: 550, 
          mx: "auto", 
          mb: 12,
          position: 'relative'
        }}
      >
        <TextField
          placeholder="Your Email"
          fullWidth
          sx={{
            "& .MuiOutlinedInput-root": { 
              backgroundColor: "transparent", 
              borderRadius: "9999px", 
              border: "1px solid #626381",
              pr: "140px",
              color: 'white',
              "& fieldset": { border: "none" } 
            },
            "& input": { fontSize: 16, py: "18px", px: 4, color: '#B2B3CF' }
          }}
        />
        <Button 
          variant="contained" 
          sx={{ 
            backgroundColor: "#49BBBD", 
            color: "#fff", 
            borderRadius: "9999px", 
            fontWeight: 600, 
            textTransform: "none", 
            px: 5, 
            py: 1.5,
            position: 'absolute',
            right: 6,
            top: '50%',
            transform: 'translateY(-50%)',
            fontSize: 18,
            "&:hover": { backgroundColor: "#3da9ab" } 
          }}
        >
          Subscribe
        </Button>
      </Stack>

      {/* Links */}
      <Stack direction="row" justifyContent="center" alignItems="center" gap={3} mb={3}>
        <Link href="#" underline="none" sx={{ color: "#B2B3CF", fontSize: 20, "&:hover": { color: '#fff' } }}>Careers</Link>
        <Typography sx={{ color: "#626381", fontSize: 20 }}>|</Typography>
        <Link href="#" underline="none" sx={{ color: "#B2B3CF", fontSize: 20, "&:hover": { color: '#fff' } }}>Privacy Policy</Link>
        <Typography sx={{ color: "#626381", fontSize: 20 }}>|</Typography>
        <Link href="#" underline="none" sx={{ color: "#B2B3CF", fontSize: 20, "&:hover": { color: '#fff' } }}>Terms & Conditions</Link>
      </Stack>

      {/* Copyright */}
      <Typography sx={{ color: "#B2B3CF", fontSize: 18, fontWeight: 400 }}>
        © 2021 Class Technologies Inc.
      </Typography>

    </Box>
  )
}

export default Footer
