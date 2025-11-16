namespace BackendRecetas.Modelo.DTOs
{
    public interface IAutenticacionServicio
    {
        Task<CheckAutenticacion> Registrar(RegistroUsuarioDTO dto);
        Task<CheckAutenticacion> Login(LoginDTO dto);
        Task<bool> ValidarToken(string token);
        Task <string> ObtenerUsuarioIdDeToken(string token);
    }
}
