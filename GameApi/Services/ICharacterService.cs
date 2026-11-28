using GameApi.DTOs;

namespace GameApi.Services;

public interface ICharacterService
{
    Task<IReadOnlyList<CharacterResponse>> GetAllAsync(int accountId);

    Task<CharacterResponse> CreateAsync(int accountId, CreateCharacterRequest request);

    Task<CharacterResponse?> UpdateAsync(int accountId, int characterId, UpdateCharacterRequest request);

    Task<bool> DeleteAsync(int accountId, int characterId);
}
