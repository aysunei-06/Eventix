namespace Eventix.Application.Dtos.Organizer.Response;

public record GetOrganizerDetailDto
(
    Guid Id,
    string CompanyName,
    string Description,
    string? LogoUrl,
    bool IsVerified,
    DateTime CreatedAt,
    DateTime? UpdatedAt
);