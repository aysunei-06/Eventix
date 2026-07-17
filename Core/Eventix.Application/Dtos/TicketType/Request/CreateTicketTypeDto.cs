namespace Eventix.Application.Dtos.TicketType.Request;

public record CreateTicketTypeDto
(
    string Name,
    decimal Price,
    int Quantity,
    Guid EventId
);