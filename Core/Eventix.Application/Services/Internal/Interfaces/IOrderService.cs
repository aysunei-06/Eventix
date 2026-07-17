using Eventix.Application.Dtos.Order.Request;
using Eventix.Application.Dtos.Order.Response;

namespace Eventix.Application.Services.Internal.Interfaces;

public interface IOrderService
{
    Task CreateAsync(CreateOrderDto dto);

    Task<List<GetOrderListDto>> GetAllAsync();

    Task<GetOrderDetailDto> GetByIdAsync(Guid id);

    Task CancelAsync(Guid id);
}