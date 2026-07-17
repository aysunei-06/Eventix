using Eventix.Domain.Enums;

namespace Eventix.Application.Dtos.Payment.Response;

public record GetPaymentListDto
(
    Guid Id,
    decimal Amount,
    string TransactionId,
    PaymentStatus Status
);