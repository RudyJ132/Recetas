namespace BackendRecetas.Modelo
{
    public class Usuario
    {
        public string Id { get; set; }
        public string Nombre { get; set; }
        
        public string CorreoElectronico { get; set; }

        public string Contrasena{ get; set; }


        // validar que todos los campos existan
        public bool Validar ()
        {
            return false;
        }
    }
}
