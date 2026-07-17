namespace Eventix.Application.Dtos.TicketType.Request;

public record UpdateTicketTypeDto
(
    Guid Id,
    string Name,
    decimal Price,
    int Quantity
);