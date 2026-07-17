namespace Eventix.Application.Dtos.Hall.Response;

public record GetHallListDto
(
    Guid Id,
    string Name,
    int Capacity
);