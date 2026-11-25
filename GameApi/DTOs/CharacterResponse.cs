namespace GameApi.DTOs;

public record CharacterResponse(int Id, string Name, string Class, int Level, int Hp, int AccountId);
