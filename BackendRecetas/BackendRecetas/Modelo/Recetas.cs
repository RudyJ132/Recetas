namespace BackendRecetas.Modelo
{
    public class Recetas
    {
        
        public string Id { get; set; }
        public string Nombre { get; set; }

        List <string> Ingredientes { get; set; }
        List <string> Pasos {  get; set; }
        
        public NivelDificultad Dificultad { get; set; }
        public int TiempoPreparacionMinutos { get; set; }
        public bool EsPublica { get; set; }
        public string UsuarioIdCreador { get; set; }
       
        public DateTime FechaCreacion { get; set; }


        // validar que todos los campos existan
        public bool Validar()
        {
            return false;
        }
    }
}
