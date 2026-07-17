using Eventix.Domain.Enums;
using Eventix.Application.Dtos.OrderItem.Response;

namespace Eventix.Application.Dtos.Order.Response;

public record GetOrderDetailDto
(
    Guid Id,
    decimal TotalPrice,
    OrderStatus Status,
    DateTime OrderDate,
    List<GetOrderItemDto> OrderItems
);