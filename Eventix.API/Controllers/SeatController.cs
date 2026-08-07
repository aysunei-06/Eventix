using Eventix.Application.Dtos.Seat.Request;
using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Eventix.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SeatController : ControllerBase
{
    private readonly ISeatService _service;

    public SeatController(ISeatService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromForm] CreateSeatDto dto)
    {
        var result = await _service.CreateAsync(dto);

        return StatusCode(result.StatusCode, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromForm] UpdateSeatDto dto)
    {
        dto = dto with { Id = id };

        var result = await _service.UpdateAsync(dto);

        return StatusCode(result.StatusCode, result);
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var result = await _service.DeleteAsync(id);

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

    [HttpGet("event/{eventId}")]
    public async Task<IActionResult> GetByEvent(Guid eventId)
    {
        var result = await _service.GetByEventAsync(eventId);
        return StatusCode(result.StatusCode, result);
    }

    [HttpPost("generate")]
    public async Task<IActionResult> GenerateSeats(CreateSeatRangeDto dto)
    {
        var result = await _service.GenerateSeatsAsync(dto);

        return StatusCode(result.StatusCode, result);
    }
}