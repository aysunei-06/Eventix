namespace Eventix.Application.Dtos.Category.Response;

public record GetCategoryDetailDto
(
    Guid Id,
    string Name,
    DateTime CreatedAt,
    DateTime? UpdatedAt
);