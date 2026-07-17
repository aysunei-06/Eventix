namespace Eventix.Application.Dtos.Organizer.Request;

public record CreateOrganizerDto
(
    string CompanyName,
    string Description,
    string? LogoUrl
);