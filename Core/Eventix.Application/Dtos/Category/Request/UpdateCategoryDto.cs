namespace Eventix.Application.Dtos.Category.Request;

public record UpdateCategoryDto
(
    Guid Id,
    string Name
);