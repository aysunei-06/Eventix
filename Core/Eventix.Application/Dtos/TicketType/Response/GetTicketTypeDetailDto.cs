namespace Eventix.Application.Dtos.TicketType.Response;

public record GetTicketTypeDetailDto
(
    Guid Id,
    string Name,
    decimal Price,
    int Quantity,
    int RemainingQuantity,
    Guid EventId,
    string EventTitle
);