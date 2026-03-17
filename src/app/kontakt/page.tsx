"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import IconButton from "@mui/material/IconButton";

export default function KontaktPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // In a real app this would send the form data to a backend
    setSubmitted(true);
  }

  return (
    <>
      <Box
        sx={{
          bgcolor: "#F5F0EB",
          py: { xs: 8, md: 12 },
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h3" component="h1" sx={{ mb: 2 }}>
            Kontakt meg
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Har du spørsmål, ønsker et pristilbud, eller bare vil si hei?
            Fyll ut skjemaet eller bruk kontaktinformasjonen under.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={6}>
          {/* Contact form */}
          <Grid size={{ xs: 12, md: 7 }}>
            {submitted ? (
              <Alert severity="success" sx={{ mb: 3 }}>
                Takk for meldingen! Jeg svarer deg så snart jeg kan.
              </Alert>
            ) : (
              <Box component="form" onSubmit={handleSubmit}>
                <Typography variant="h5" sx={{ mb: 3 }}>
                  Send meg en melding
                </Typography>
                <Grid container spacing={2}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="Navn"
                      name="name"
                      fullWidth
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField
                      label="E-post"
                      name="email"
                      type="email"
                      fullWidth
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      label="Telefon (valgfritt)"
                      name="phone"
                      fullWidth
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      label="Hva kan jeg hjelpe deg med?"
                      name="message"
                      multiline
                      rows={5}
                      fullWidth
                      required
                    />
                  </Grid>
                  <Grid size={{ xs: 12 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                    >
                      Send melding
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            )}
          </Grid>

          {/* Contact info */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Card sx={{ height: "100%" }}>
              <CardContent sx={{ p: 4 }}>
                <Typography variant="h5" sx={{ mb: 3 }}>
                  Kontaktinformasjon
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 2,
                    mb: 3,
                  }}
                >
                  <EmailIcon sx={{ color: "primary.main", mt: 0.3 }} />
                  <Box>
                    <Typography variant="subtitle2">E-post</Typography>
                    <Typography variant="body2" color="text.secondary">
                      kontakt@sytraaden.no
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 2,
                    mb: 3,
                  }}
                >
                  <PhoneIcon sx={{ color: "primary.main", mt: 0.3 }} />
                  <Box>
                    <Typography variant="subtitle2">Telefon</Typography>
                    <Typography variant="body2" color="text.secondary">
                      +47 123 45 678
                    </Typography>
                  </Box>
                </Box>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 2,
                    mb: 3,
                  }}
                >
                  <LocationOnIcon sx={{ color: "primary.main", mt: 0.3 }} />
                  <Box>
                    <Typography variant="subtitle2">Sted</Typography>
                    <Typography variant="body2" color="text.secondary">
                      [Din by], Norge
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ mt: 4 }}>
                  <Typography variant="subtitle2" sx={{ mb: 1 }}>
                    Følg meg
                  </Typography>
                  <Box>
                    <IconButton
                      href="https://instagram.com/sytraden"
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ color: "primary.main" }}
                      aria-label="Instagram"
                    >
                      <InstagramIcon />
                    </IconButton>
                    <IconButton
                      href="https://facebook.com/sytraden"
                      target="_blank"
                      rel="noopener noreferrer"
                      sx={{ color: "primary.main" }}
                      aria-label="Facebook"
                    >
                      <FacebookIcon />
                    </IconButton>
                  </Box>
                </Box>

                <Box
                  sx={{
                    mt: 4,
                    p: 2,
                    bgcolor: "#F5F0EB",
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                    Svartid
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Jeg svarer vanligvis innen 1–2 virkedager. For hastesaker,
                    ring gjerne!
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
