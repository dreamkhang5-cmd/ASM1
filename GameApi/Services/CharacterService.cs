using GameApi.Data;
using GameApi.DTOs;
using GameApi.Models;
using Microsoft.EntityFrameworkCore;

namespace GameApi.Services;

public class CharacterService : ICharacterService
{
    private readonly AppDbContext _db;

    public CharacterService(AppDbContext db)
    {
        _db = db;
    }

    public async Task<CharacterResponse> CreateAsync(int accountId, CreateCharacterRequest request)
    {
        var character = new Character
        {
            Name = request.Name,
            Class = request.Class,
            AccountId = accountId,
            CreatedAt = DateTime.UtcNow
        };

        _db.Characters.Add(character);
        await _db.SaveChangesAsync();

        return ToResponse(character);
    }

    public async Task<CharacterResponse?> UpdateAsync(
        int accountId,
        int characterId,
        UpdateCharacterRequest request)
    {
        var character = await _db.Characters
            .SingleOrDefaultAsync(c => c.Id == characterId);

        if (character is null || character.AccountId != accountId)
        {
            return null;
        }

        character.Name = request.Name;
        character.Class = request.Class;
        character.Level = request.Level!.Value;
        character.Hp = request.Hp!.Value;

        await _db.SaveChangesAsync();

        return ToResponse(character);
    }

    private static CharacterResponse ToResponse(Character character) =>
        new(character.Id, character.Name, character.Class, character.Level, character.Hp, character.AccountId);
}
