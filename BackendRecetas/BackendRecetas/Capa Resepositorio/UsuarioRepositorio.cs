using static BackendRecetas.Capa_Resepositorio.IUsarioRepositorio;

namespace BackendRecetas.Modelo
{
    public class UsuarioRepositorio : IUsuarioRepositorio
    {
        private string ruta_archivo {  get; set; }

        public Task<bool> Actualizar(Usuario usuario)
        {
            throw new NotImplementedException();
        }

        public Task<Usuario> Crear(Usuario usuario)
        {
            throw new NotImplementedException();
        }

        public Task<bool> Eliminar(string id)
        {
            throw new NotImplementedException();
        }

        public Task<Usuario> ObtenerPorCorreo(string correo)
        {
            throw new NotImplementedException();
        }

        public Task<Usuario> ObtenerPorId(string id)
        {
            throw new NotImplementedException();
        }

        public Task<List<Usuario>> ObtenerTodos()
        {
            throw new NotImplementedException();
        }
    }
}
