namespace BackendRecetas.Modelo
{
    public interface IRecetaRepositorio
    {

        Task<Recetas> ObtenerPorId(string id);
        Task <List<Recetas>> ObtenerTodas();
        Task <List<Recetas>> ObtenerPublicas();
        Task <List<Recetas>>ObtenerPorUsuario(string usuarioId);
        Task <Recetas> Crear(Recetas receta);
        Task <bool> Actualizar(Recetas receta);
        Task <bool> Eliminar(string id);
    }
}




