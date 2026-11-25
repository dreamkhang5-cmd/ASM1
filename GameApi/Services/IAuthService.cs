using GameApi.DTOs;

namespace GameApi.Services;

public interface IAuthService
{
    Task<AccountResponse?> RegisterAsync(RegisterRequest request);

    Task<LoginResponse?> LoginAsync(LoginRequest request);
}
