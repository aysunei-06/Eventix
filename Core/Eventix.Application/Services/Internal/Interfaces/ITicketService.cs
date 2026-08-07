using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface ITicketService
{
    Task<ApiResponse> GetAllAsync();

    Task<ApiResponse> GetByIdAsync(Guid id);

    Task<ApiResponse> UpdateAsync(UpdateTicketDto dto);

    Task<ApiResponse> ValidateTicketAsync(Guid id);
    Task<byte[]> GenerateQrCodeAsync(Guid id);
}