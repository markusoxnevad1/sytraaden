"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";

const pages = [
  { label: "Hjem", href: "/" },
  { label: "Om meg", href: "/om" },
  { label: "Galleri", href: "/galleri" },
  { label: "Tjenester", href: "/tjenester" },
  { label: "Kontakt", href: "/kontakt" },
];

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: "background.paper",
          borderBottom: "1px solid",
          borderColor: "divider",
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ justifyContent: "space-between" }}>
            <Typography
              variant="h5"
              component={Link}
              href="/"
              sx={{
                color: "primary.main",
                textDecoration: "none",
                fontWeight: 400,
                letterSpacing: "0.1em",
              }}
            >
              Sytråden
            </Typography>

            {/* Desktop nav */}
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 1 }}>
              {pages.map((page) => (
                <Button
                  key={page.href}
                  component={Link}
                  href={page.href}
                  sx={{
                    color:
                      pathname === page.href
                        ? "primary.main"
                        : "text.secondary",
                    fontWeight: pathname === page.href ? 600 : 400,
                    "&:hover": {
                      bgcolor: "transparent",
                      color: "primary.main",
                    },
                  }}
                >
                  {page.label}
                </Button>
              ))}
            </Box>

            {/* Mobile menu button */}
            <IconButton
              sx={{ display: { md: "none" }, color: "primary.main" }}
              onClick={() => setDrawerOpen(true)}
              aria-label="Åpne meny"
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 260, pt: 2 }}>
          <Typography
            variant="h6"
            sx={{ px: 3, pb: 1, color: "primary.main", letterSpacing: "0.1em" }}
          >
            Sytråden
          </Typography>
          <List>
            {pages.map((page) => (
              <ListItem key={page.href} disablePadding>
                <ListItemButton
                  component={Link}
                  href={page.href}
                  onClick={() => setDrawerOpen(false)}
                  selected={pathname === page.href}
                >
                  <ListItemText primary={page.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
