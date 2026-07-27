using Shopify.Application.Responses;

namespace Eventix.Application.Services.External.Interfaces;

public interface IPaymentService
{
    Task<ApiResponse> ConfirmPaymentAsync(string sessionId);
    Task<ApiResponse> CreateCheckoutSessionAsync(Guid orderId);
}