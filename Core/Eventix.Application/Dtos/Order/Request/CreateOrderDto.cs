using Eventix.Application.Dtos.OrderItem.Request;

namespace Eventix.Application.Dtos.Order.Request;

public record CreateOrderDto
(
    List<CreateOrderItemDto> OrderItems
);







