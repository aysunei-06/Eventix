namespace Eventix.Application.Dtos.Organizer.Response;

public record GetOrganizerListDto
(
    Guid Id,
    string CompanyName,
    string? LogoUrl,
    bool IsVerified
);