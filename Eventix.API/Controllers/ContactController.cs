using Eventix.Application.Dtos.Contact.Request;
using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace Eventix.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController : ControllerBase
{
    private readonly IContactService _contactService;

    public ContactController(IContactService contactService)
    {
        _contactService = contactService;
    }

    [HttpPost]
    public async Task<IActionResult> SendMessage(SendContactMessageDto dto)
    {
        await _contactService.SendMessageAsync(dto);

        return Ok(new
        {
            Message = "Your message has been sent successfully."
        });
    }
}