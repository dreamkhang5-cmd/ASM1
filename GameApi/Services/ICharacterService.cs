using GameApi.DTOs;

namespace GameApi.Services;

public interface ICharacterService
{
    Task<CharacterResponse> CreateAsync(int accountId, CreateCharacterRequest request);

    Task<CharacterResponse?> UpdateAsync(int accountId, int characterId, UpdateCharacterRequest request);
}
