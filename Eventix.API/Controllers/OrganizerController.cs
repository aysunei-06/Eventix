using Eventix.Application.Dtos.Organizer.Request;
using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Eventix.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrganizerController : ControllerBase
{
    private readonly IOrganizerService _service;

    public OrganizerController(IOrganizerService service)
    {
        _service = service;
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromForm] CreateOrganizerDto dto)
    {
        Console.WriteLine("CREATE ACTION");

        var result = await _service.CreateAsync(dto);

        return StatusCode(result.StatusCode, result);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromForm] UpdateOrganizerDto dto)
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
}