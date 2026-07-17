using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface IPaymentService
{
    Task<ApiResponse> GetAllAsync();

    Task<ApiResponse> GetByIdAsync(Guid id);

    Task<ApiResponse> VerifyPaymentAsync(Guid paymentId);
}