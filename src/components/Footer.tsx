"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import IconButton from "@mui/material/IconButton";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "primary.dark",
        color: "primary.contrastText",
        py: 6,
        mt: "auto",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography
              variant="h6"
              sx={{ letterSpacing: "0.1em", mb: 1 }}
            >
              Sytråden
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.85 }}>
              Håndlagde klær med kjærlighet og omtanke.
              Hver søm forteller en historie.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              Sider
            </Typography>
            {[
              { label: "Hjem", href: "/" },
              { label: "Om meg", href: "/om" },
              { label: "Galleri", href: "/galleri" },
              { label: "Tjenester", href: "/tjenester" },
              { label: "Kontakt", href: "/kontakt" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                underline="hover"
                display="block"
                sx={{ color: "inherit", opacity: 0.85, mb: 0.5 }}
              >
                {link.label}
              </Link>
            ))}
          </Grid>

          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              Kontakt
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
              <EmailIcon fontSize="small" />
              <Typography variant="body2">kontakt@sytraaden.no</Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <PhoneIcon fontSize="small" />
              <Typography variant="body2">+47 123 45 678</Typography>
            </Box>
            <Box>
              <IconButton
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: "inherit" }}
                aria-label="Instagram"
              >
                <InstagramIcon />
              </IconButton>
              <IconButton
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ color: "inherit" }}
                aria-label="Facebook"
              >
                <FacebookIcon />
              </IconButton>
            </Box>
          </Grid>
        </Grid>

        <Typography
          variant="body2"
          align="center"
          sx={{ mt: 4, pt: 3, borderTop: "1px solid rgba(255,255,255,0.2)", opacity: 0.7 }}
        >
          © {new Date().getFullYear()} Sytråden. Alle rettigheter reservert.
        </Typography>
      </Container>
    </Box>
  );
}
