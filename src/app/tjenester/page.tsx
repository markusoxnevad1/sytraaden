"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CheckroomIcon from "@mui/icons-material/Checkroom";
import BuildIcon from "@mui/icons-material/Build";
import StraightenIcon from "@mui/icons-material/Straighten";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import ChildCareIcon from "@mui/icons-material/ChildCare";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";

const services = [
  {
    icon: <CheckroomIcon sx={{ fontSize: 44 }} />,
    title: "Skreddersydde klær",
    description:
      "Få et helt unikt plagg laget etter dine mål og ønsker. Vi samarbeider fra idé til ferdig produkt.",
  },
  {
    icon: <BuildIcon sx={{ fontSize: 44 }} />,
    title: "Reparasjoner",
    description:
      "Revet søm, ødelagt glidelås eller hull? Jeg fikser det meste og gir klærne dine nytt liv.",
  },
  {
    icon: <StraightenIcon sx={{ fontSize: 44 }} />,
    title: "Tilpasninger",
    description:
      "Har du et plagg som nesten passer? Jeg kan legge inn, legge ut, korte ned eller forlenge.",
  },
  {
    icon: <AutoFixHighIcon sx={{ fontSize: 44 }} />,
    title: "Redesign",
    description:
      "Gi gamle favoritter et nytt uttrykk. Jeg kan forvandle et plagg til noe helt nytt.",
  },
  {
    icon: <ChildCareIcon sx={{ fontSize: 44 }} />,
    title: "Barneklær",
    description:
      "Søte, komfortable og holdbare klær for de minste – laget i myke, naturlige materialer.",
  },
  {
    icon: <CardGiftcardIcon sx={{ fontSize: 44 }} />,
    title: "Gaver og tilbehør",
    description:
      "Håndlagde gaver som vesker, puter, og tilbehør. Perfekt til en spesiell anledning.",
  },
];

export default function TjenesterPage() {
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
            Tjenester
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Her er en oversikt over hva jeg kan hjelpe deg med. Ta kontakt for
            en uforpliktende prat!
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={4}>
          {services.map((service) => (
            <Grid key={service.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  height: "100%",
                  textAlign: "center",
                  p: 2,
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
                  },
                }}
              >
                <CardContent>
                  <Box sx={{ color: "primary.main", mb: 2 }}>
                    {service.icon}
                  </Box>
                  <Typography variant="h6" sx={{ mb: 1.5 }}>
                    {service.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {service.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Note about pricing */}
      <Box sx={{ bgcolor: "#F5F0EB", py: { xs: 6, md: 8 } }}>
        <Container maxWidth="sm" sx={{ textAlign: "center" }}>
          <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
            Priser
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Prisene varierer basert på prosjektets omfang, materialvalg og
            kompleksitet. Ta kontakt for et uforpliktende prisoverslag – det
            koster ingenting å spørre!
          </Typography>
        </Container>
      </Box>
    </>
  );
}
