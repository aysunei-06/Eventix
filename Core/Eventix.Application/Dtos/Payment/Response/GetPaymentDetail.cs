using Eventix.Domain.Enums;

namespace Eventix.Application.Dtos.Payment.Response;

public record GetPaymentDetailDto
(
    Guid Id,
    decimal Amount,
    string TransactionId,
    PaymentStatus Status,
    Guid OrderId
);