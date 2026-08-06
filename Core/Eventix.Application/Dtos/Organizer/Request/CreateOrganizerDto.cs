

using Microsoft.AspNetCore.Http;

namespace Eventix.Application.Dtos.Organizer.Request;

public record CreateOrganizerDto
(
    string CompanyName,
    string Description,
    IFormFile? Logo
);