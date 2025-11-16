
namespace BackendRecetas.Modelo
{
    public class RecetaRepositorio : IRecetaRepositorio
    {
        private string ruta_archivo {  get; set; }
        private string semaphoreSlim { get; set; }

        public Task<bool> Actualizar(Recetas receta)
        {
            throw new NotImplementedException();
        }

        public Task<Recetas> Crear(Recetas receta)
        {
            throw new NotImplementedException();
        }

        public Task<bool> Eliminar(string id)
        {
            throw new NotImplementedException();
        }

        public Task<Recetas> ObtenerPorId(string id)
        {
            throw new NotImplementedException();
        }

        public Task<List<Recetas>> ObtenerPorUsuario(string usuarioId)
        {
            throw new NotImplementedException();
        }

        public Task<List<Recetas>> ObtenerPublicas()
        {
            throw new NotImplementedException();
        }

        public Task<List<Recetas>> ObtenerTodas()
        {
            throw new NotImplementedException();
        }
    }
}
