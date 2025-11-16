import { RecetaCard } from "../componentes/RecetaCard";
import { recetasEjemplo } from "../Data/RecetaPublic";

import { Box, Container, Typography } from "@mui/material";

export const Home = () => {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Header */}

      {/* Contenido principal */}
      <Container sx={{ flex: 1, py: 4 }}>
        <Typography variant="h4" sx={{ mb: 3, fontWeight: "bold" }}>
          Recetas
        </Typography>

        <Box
          sx={{
            width: '100%',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
            gap: 3,
          }}
        >
          {recetasEjemplo.map((receta) => (
            <RecetaCard key={receta.id} receta={receta} />
          ))}
        </Box>
      </Container>
      {/* Footer */}
    </Box>
  );
};
