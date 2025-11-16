using BackendRecetas.Capa_Servicio;
using BackendRecetas.Modelo.DTOs;
using static BackendRecetas.Capa_Resepositorio.IUsarioRepositorio;

namespace BackendRecetas.Modelo
{
    public class AutenticacionService(IUsuarioRepositorio repositorio) : IAutenticacionServicio
    {
        public Task<CheckAutenticacion> Login(LoginDTO dto)
        {
            throw new NotImplementedException();
        }

        public Task<string> ObtenerUsuarioIdDeToken(string token)
        {
            throw new NotImplementedException();
        }

        public Task<CheckAutenticacion> Registrar(RegistroUsuarioDTO dto)
        {
            throw new NotImplementedException();
        }

        public Task<bool> ValidarToken(string token)
        {
            throw new NotImplementedException();
        }
    }
}
