using System.Security.Claims;
using GameApi.DTOs;
using GameApi.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GameApi.Controllers;

[ApiController]
[Authorize]
[Route("api/characters")]
public class CharactersController : ControllerBase
{
    private readonly ICharacterService _characterService;

    public CharactersController(ICharacterService characterService)
    {
        _characterService = characterService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var accountId = GetAccountId();
        if (accountId is null)
        {
            return Unauthorized();
        }

        var characters = await _characterService.GetAllAsync(accountId.Value);
        return Ok(characters);
    }

    [HttpPost]
    public async Task<IActionResult> Create(CreateCharacterRequest request)
    {
        var accountId = GetAccountId();
        if (accountId is null)
        {
            return Unauthorized();
        }

        var character = await _characterService.CreateAsync(accountId.Value, request);
        return StatusCode(StatusCodes.Status201Created, character);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdateCharacterRequest request)
    {
        var accountId = GetAccountId();
        if (accountId is null)
        {
            return Unauthorized();
        }

        var character = await _characterService.UpdateAsync(accountId.Value, id, request);
        if (character is null)
        {
            return NotFound(new { message = "Không tìm thấy nhân vật của bạn" });
        }

        return Ok(character);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var accountId = GetAccountId();
        if (accountId is null)
        {
            return Unauthorized();
        }

        var deleted = await _characterService.DeleteAsync(accountId.Value, id);
        if (!deleted)
        {
            return NotFound(new { message = "Không tìm thấy nhân vật của bạn" });
        }

        return NoContent();
    }

    private int? GetAccountId()
    {
        var value = User.FindFirstValue(ClaimTypes.NameIdentifier);
        return int.TryParse(value, out var accountId) ? accountId : null;
    }
}
