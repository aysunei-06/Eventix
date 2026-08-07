using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Eventix.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TicketController : ControllerBase
{
    private readonly ITicketService _service;

    public TicketController(ITicketService service)
    {
        _service = service;
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] UpdateTicketDto dto)
    {
        dto = dto with { Id = id };

        var result = await _service.UpdateAsync(dto);

        return StatusCode(result.StatusCode, result);
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _service.GetAllAsync();

        return StatusCode(result.StatusCode, result);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var result = await _service.GetByIdAsync(id);

        return StatusCode(result.StatusCode, result);
    }

    [HttpPatch("{id}/validate")]
    public async Task<IActionResult> Validate(Guid id)
    {
        var result = await _service.ValidateTicketAsync(id);

        return StatusCode(result.StatusCode, result);
    }

    [HttpGet("{id}/qrcode")]
    public async Task<IActionResult> GetQrCode(Guid id)
    {
        var image = await _service.GenerateQrCodeAsync(id);

        return File(image, "image/png");
    }
}