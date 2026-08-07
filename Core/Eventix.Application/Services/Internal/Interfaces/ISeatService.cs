using Eventix.Application.Dtos.Seat.Request;
using Eventix.Application.Dtos.Seat.Response;
using Eventix.Application.Services.Internal.Interfaces;
using Shopify.Application.Responses;

public interface ISeatService
    : IGenericService<
        CreateSeatDto,
        UpdateSeatDto,
        GetSeatListDto,
        GetSeatListDto>
{
    Task<ApiResponse> GetByEventAsync(Guid eventId);
    Task<ApiResponse> GenerateSeatsAsync(CreateSeatRangeDto dto);
}