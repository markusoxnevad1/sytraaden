"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";

export default function OmPage() {
  return (
    <>
      {/* Hero */}
      <Box
        sx={{
          bgcolor: "#F5F0EB",
          py: { xs: 8, md: 12 },
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h3"
            component="h1"
            sx={{ mb: 2 }}
          >
            Om meg
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Personen bak nålen og tråden
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={6} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&h=700&fit=crop"
              alt="Portrett ved symaskinen"
              sx={{
                width: "100%",
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
              }}
            />
          </Grid>
          <Grid size={{ xs: 12, md: 6 }}>
            <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
              Hei, og velkommen!
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              Jeg heter [Navn] og bor i [Sted]. Søm har vært min lidenskap i
              mange år, og Sytråden er mitt lille hjørne der jeg kan dele
              gleden ved å lage noe med egne hender.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              Det hele startet med et ønske om å lage unike klær som ikke finnes
              i butikken – plagg med personlighet og sjel. Etter hvert begynte
              venner og familie å spørre om jeg kunne sy for dem også, og slik
              vokste Sytråden frem.
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 2 }}>
              Jeg elsker å jobbe med naturlige materialer som lin, bomull og ull.
              Hvert plagg jeg lager er unikt, og jeg legger stor vekt på
              kvalitet og detaljer. For meg handler søm om mer enn bare klær –
              det handler om å skape noe varig og meningsfylt.
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Når jeg ikke sitter ved symaskinen, liker jeg å [hobby/interesse].
              Ta gjerne kontakt om du har et prosjekt du ønsker hjelp med!
            </Typography>
          </Grid>
        </Grid>
      </Container>

      {/* Values */}
      <Box sx={{ bgcolor: "#F5F0EB", py: { xs: 8, md: 10 } }}>
        <Container maxWidth="md">
          <Typography
            variant="h4"
            component="h2"
            align="center"
            sx={{ mb: 6 }}
          >
            Mine verdier
          </Typography>
          <Grid container spacing={4}>
            {[
              {
                title: "Kvalitet fremfor kvantitet",
                text: "Jeg tar meg tid med hvert plagg for å sikre at resultatet er noe vi begge kan være stolte av.",
              },
              {
                title: "Bærekraft",
                text: "Ved å lage klær som varer, og ved å reparere det som kan fikses, bidrar vi til mindre tekstilavfall.",
              },
              {
                title: "Personlig service",
                text: "Du er ikke et ordrenummer – vi samarbeider tett for å skape akkurat det du drømmer om.",
              },
            ].map((value) => (
              <Grid key={value.title} size={{ xs: 12, md: 4 }}>
                <Box sx={{ textAlign: "center" }}>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {value.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {value.text}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
}
