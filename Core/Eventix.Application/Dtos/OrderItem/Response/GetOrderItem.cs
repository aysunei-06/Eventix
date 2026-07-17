namespace Eventix.Application.Dtos.OrderItem.Response;

public record GetOrderItemDto
(
    Guid TicketId,
    string TicketNumber,
    string EventTitle,
    string TicketType,
    decimal Price
);