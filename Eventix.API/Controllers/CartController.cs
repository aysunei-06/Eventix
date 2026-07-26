using Eventix.Application.Dtos.Cart.Request;
using Eventix.Application.Services.External.Interfaces;
using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Eventix.API.Controllers;

[ApiController]
[Route("api/[controller]/[action]")]
[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
public class CartController(ICartService cartService) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get()
    {
        var result = await cartService.GetCartAsync();

        return StatusCode(result.StatusCode, result);
    }

    [HttpPost]
    public async Task<IActionResult> Add([FromBody] CreateCartItemDto dto)
    {
        var result = await cartService.AddToCartAsync(dto);

        return StatusCode(result.StatusCode, result);
    }

    [HttpDelete("{seatId}")]
    public async Task<IActionResult> Remove(Guid seatId)
    {
        var result = await cartService.RemoveFromCartAsync(seatId);

        return StatusCode(result.StatusCode, result);
    }

    [HttpDelete]
    public async Task<IActionResult> Clear()
    {
        var result = await cartService.ClearCartAsync();

        return StatusCode(result.StatusCode, result);
    }
}