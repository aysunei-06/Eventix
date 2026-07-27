using Shopify.Application.Responses;

namespace Eventix.Application.Services.External.Interfaces;

public interface IPaymentService
{
    Task<ApiResponse> CreateCheckoutSessionAsync();
}