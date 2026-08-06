
using Microsoft.AspNetCore.Http;

namespace Eventix.Application.Dtos.Organizer.Request;


public record UpdateOrganizerDto
(
    Guid Id,
    string CompanyName,
    string Description,
    IFormFile? Logo
);