namespace Eventix.Application.Dtos.TicketType.Response;

public record GetTicketTypeListDto
(
    Guid Id,
    string Name,
    decimal Price,
    int RemainingQuantity
);