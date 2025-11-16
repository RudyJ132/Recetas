import { Card, CardContent,  Typography } from '@mui/material'
import type { RecetaCardProps, Receta } from '../Type/type'
export const RecetaCard = ({ receta }: RecetaCardProps) => {
  console.log ("RecetaNombre" , receta.nombre)
    return (
        <Card>
            <CardContent sx={{ height: '100%' }}>
              <Typography variant="h5" component="div">
                {receta.nombre}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {receta.ingredientes}
              </Typography>
            </CardContent>
                    </Card>
  );
}
