using BackendRecetas.Modelo;

namespace BackendRecetas.Capa_Resepositorio
{
    public interface IUsarioRepositorio
    {
        public interface IUsuarioRepositorio
        {
            Task<Usuario> ObtenerPorId(string id);
            Task<Usuario> ObtenerPorCorreo(string correo);
            Task<List <Usuario>>ObtenerTodos();
            Task <Usuario> Crear(Usuario usuario);
            Task <bool> Actualizar(Usuario usuario);
            Task <bool> Eliminar(string id);
        }
    }
}