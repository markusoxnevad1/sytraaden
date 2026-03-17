"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Link from "next/link";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CheckroomIcon from "@mui/icons-material/Checkroom";
import BuildIcon from "@mui/icons-material/Build";
import FavoriteIcon from "@mui/icons-material/Favorite";

const highlights = [
  {
    icon: <CheckroomIcon sx={{ fontSize: 40 }} />,
    title: "Skreddersydd",
    description:
      "Hvert plagg er unikt og laget etter dine ønsker og mål. Perfekt passform, hver gang.",
  },
  {
    icon: <BuildIcon sx={{ fontSize: 40 }} />,
    title: "Reparasjoner",
    description:
      "Gi klærne dine nytt liv. Jeg fikser og reparerer alt fra glidelåser til hull.",
  },
  {
    icon: <FavoriteIcon sx={{ fontSize: 40 }} />,
    title: "Laget med kjærlighet",
    description:
      "Hvert sting er satt med omtanke. Kvalitet og passion i hvert eneste plagg.",
  },
];

const featuredWork = [
  {
    src: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&h=400&fit=crop",
    alt: "Håndlaget kjole i lin",
    title: "Sommerkjole i lin",
  },
  {
    src: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=400&fit=crop",
    alt: "Skreddersydd skjorte",
    title: "Skreddersydd skjorte",
  },
  {
    src: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600&h=400&fit=crop",
    alt: "Barneklær i bomull",
    title: "Barneklær i bomull",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero section */}
      <Box
        sx={{
          position: "relative",
          minHeight: { xs: "70vh", md: "80vh" },
          display: "flex",
          alignItems: "center",
          backgroundImage:
            "url(https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1600&h=900&fit=crop)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(62, 46, 35, 0.55)",
          },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1 }}>
          <Box sx={{ maxWidth: 600 }}>
            <Typography
              variant="h2"
              component="h1"
              sx={{
                color: "#fff",
                fontWeight: 300,
                fontSize: { xs: "2.2rem", md: "3.5rem" },
                mb: 2,
                lineHeight: 1.2,
              }}
            >
              Håndlagde klær med
              <br />
              <Box component="span" sx={{ fontStyle: "italic" }}>
                kjærlighet og omtanke
              </Box>
            </Typography>
            <Typography
              variant="h6"
              sx={{ color: "rgba(255,255,255,0.9)", fontWeight: 300, mb: 4 }}
            >
              Unike plagg sydd for hånd – tilpasset akkurat deg.
            </Typography>
            <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
              <Button
                variant="contained"
                size="large"
                component={Link}
                href="/galleri"
                endIcon={<ArrowForwardIcon />}
              >
                Se mine arbeider
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                href="/kontakt"
                sx={{
                  color: "#fff",
                  borderColor: "rgba(255,255,255,0.6)",
                  "&:hover": {
                    borderColor: "#fff",
                    bgcolor: "rgba(255,255,255,0.1)",
                  },
                }}
              >
                Ta kontakt
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Highlights */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
        <Typography
          variant="h4"
          component="h2"
          align="center"
          sx={{ mb: 6 }}
        >
          Hva jeg tilbyr
        </Typography>
        <Grid container spacing={4}>
          {highlights.map((item) => (
            <Grid key={item.title} size={{ xs: 12, md: 4 }}>
              <Box sx={{ textAlign: "center", px: 2 }}>
                <Box sx={{ color: "primary.main", mb: 2 }}>{item.icon}</Box>
                <Typography variant="h6" sx={{ mb: 1 }}>
                  {item.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {item.description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Featured work */}
      <Box sx={{ bgcolor: "#F5F0EB", py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Typography
            variant="h4"
            component="h2"
            align="center"
            sx={{ mb: 2 }}
          >
            Utvalgte arbeider
          </Typography>
          <Typography
            variant="body1"
            align="center"
            color="text.secondary"
            sx={{ mb: 6, maxWidth: 500, mx: "auto" }}
          >
            Et lite utvalg av mine nyeste kreasjoner. Besøk galleriet for å se
            flere.
          </Typography>
          <Grid container spacing={3}>
            {featuredWork.map((work) => (
              <Grid key={work.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  sx={{
                    transition: "transform 0.3s, box-shadow 0.3s",
                    "&:hover": {
                      transform: "translateY(-4px)",
                      boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="280"
                    image={work.src}
                    alt={work.alt}
                  />
                  <CardContent>
                    <Typography variant="h6" sx={{ fontSize: "1rem" }}>
                      {work.title}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ textAlign: "center", mt: 5 }}>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              href="/galleri"
              endIcon={<ArrowForwardIcon />}
            >
              Se hele galleriet
            </Button>
          </Box>
        </Container>
      </Box>

      {/* CTA */}
      <Box sx={{ py: { xs: 8, md: 10 }, textAlign: "center" }}>
        <Container maxWidth="sm">
          <Typography variant="h4" component="h2" sx={{ mb: 2 }}>
            Har du et prosjekt i tankene?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Enten du ønsker et nytt plagg, trenger en reparasjon, eller bare vil
            slå av en prat – ta gjerne kontakt!
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            href="/kontakt"
          >
            Kontakt meg
          </Button>
        </Container>
      </Box>
    </>
  );
}
