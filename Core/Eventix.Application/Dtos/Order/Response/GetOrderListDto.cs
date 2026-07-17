using Eventix.Domain.Enums;

namespace Eventix.Application.Dtos.Order.Response;

public record GetOrderListDto
(
    Guid Id,
    decimal TotalPrice,
    OrderStatus Status,
    DateTime OrderDate
);