namespace Eventix.Application.Dtos.OrderItem.Response;

public record GetOrderItemDto
(
    Guid SeatId,
    string SeatNumber,
    string EventName,
    string TicketType,
    decimal Price
);