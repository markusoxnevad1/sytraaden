"use client";

import { useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

type GalleryItem = {
  src: string;
  alt: string;
  title: string;
  category: string;
};

const galleryItems: GalleryItem[] = [
  {
    src: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=800&h=600&fit=crop",
    alt: "Sommerkjole i lin",
    title: "Sommerkjole i lin",
    category: "Kjoler",
  },
  {
    src: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=600&fit=crop",
    alt: "Skreddersydd skjorte",
    title: "Skreddersydd skjorte",
    category: "Topper",
  },
  {
    src: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=800&h=600&fit=crop",
    alt: "Barneklær i bomull",
    title: "Barneklær i bomull",
    category: "Barn",
  },
  {
    src: "https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?w=800&h=600&fit=crop",
    alt: "Vinterkåpe i ull",
    title: "Vinterkåpe i ull",
    category: "Yttertøy",
  },
  {
    src: "https://images.unsplash.com/photo-1434389677669-e08b4cda3f7a?w=800&h=600&fit=crop",
    alt: "Festkjole",
    title: "Festkjole i silke",
    category: "Kjoler",
  },
  {
    src: "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&h=600&fit=crop",
    alt: "Linbukse",
    title: "Linbukse – avslappet stil",
    category: "Bukser",
  },
  {
    src: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&h=600&fit=crop",
    alt: "Brodert bluse",
    title: "Brodert bluse",
    category: "Topper",
  },
  {
    src: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&h=600&fit=crop",
    alt: "Barnekjole",
    title: "Barnekjole med blomstertrykk",
    category: "Barn",
  },
  {
    src: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=800&h=600&fit=crop",
    alt: "Hverdagskjole",
    title: "Hverdagskjole i bomull",
    category: "Kjoler",
  },
];

const categories = ["Alle", ...Array.from(new Set(galleryItems.map((i) => i.category)))];

export default function GalleriPage() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filtered =
    activeTab === 0
      ? galleryItems
      : galleryItems.filter((i) => i.category === categories[activeTab]);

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
            Galleri
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Et utvalg av mine arbeider – klikk på et bilde for å se det større.
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Box sx={{ display: "flex", justifyContent: "center", mb: 4 }}>
          <Tabs
            value={activeTab}
            onChange={(_, v) => setActiveTab(v)}
            variant="scrollable"
            scrollButtons="auto"
            textColor="primary"
            indicatorColor="primary"
          >
            {categories.map((cat) => (
              <Tab key={cat} label={cat} />
            ))}
          </Tabs>
        </Box>

        <Grid container spacing={3}>
          {filtered.map((item) => (
            <Grid key={item.title} size={{ xs: 12, sm: 6, md: 4 }}>
              <Card
                sx={{
                  cursor: "pointer",
                  transition: "transform 0.3s, box-shadow 0.3s",
                  "&:hover": {
                    transform: "translateY(-4px)",
                    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                  },
                }}
                onClick={() => setSelectedImage(item)}
              >
                <CardMedia
                  component="img"
                  height="300"
                  image={item.src}
                  alt={item.alt}
                />
                <CardContent>
                  <Typography variant="subtitle1">{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.category}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Lightbox dialog */}
      <Dialog
        open={!!selectedImage}
        onClose={() => setSelectedImage(null)}
        maxWidth="md"
        fullWidth
      >
        {selectedImage && (
          <Box sx={{ position: "relative" }}>
            <IconButton
              onClick={() => setSelectedImage(null)}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                bgcolor: "rgba(0,0,0,0.5)",
                color: "#fff",
                "&:hover": { bgcolor: "rgba(0,0,0,0.7)" },
              }}
              aria-label="Lukk"
            >
              <CloseIcon />
            </IconButton>
            <Box
              component="img"
              src={selectedImage.src.replace("w=800&h=600", "w=1200&h=900")}
              alt={selectedImage.alt}
              sx={{ width: "100%", display: "block" }}
            />
            <Box sx={{ p: 2 }}>
              <Typography variant="h6">{selectedImage.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                {selectedImage.category}
              </Typography>
            </Box>
          </Box>
        )}
      </Dialog>
    </>
  );
}
