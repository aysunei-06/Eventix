using AutoMapper;
using Eventix.Application.Dtos.Order.Request;
using Eventix.Application.Dtos.Order.Response;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;

namespace Eventix.Application.Services.Internal.Implementations;

public class OrderService : IOrderService
{
    private readonly IOrderRepository _orderRepository;
    private readonly IMapper _mapper;

    public OrderService(IOrderRepository orderRepository, IMapper mapper)
    {
        _orderRepository = orderRepository;
        _mapper = mapper;
    }

    public async Task CreateAsync(CreateOrderDto dto)
    {
        var order = _mapper.Map<Order>(dto);

        await _orderRepository.AddAsync(order);

        await _orderRepository.SaveChangesAsync();
    }

    public async Task<List<GetOrderListDto>> GetAllAsync()
    {
        var orders = await _orderRepository.GetAllAsync();

        return _mapper.Map<List<GetOrderListDto>>(orders);
    }

    public async Task<GetOrderDetailDto> GetByIdAsync(Guid id)
    {
        var order = await _orderRepository.GetByIdAsync(id);

        if (order is null)
            throw new Exception("Order not found.");

        return _mapper.Map<GetOrderDetailDto>(order);
    }

    public async Task CancelAsync(Guid id)
    {
        var order = await _orderRepository.GetByIdAsync(id);

        if (order is null)
            throw new Exception("Order not found.");

        _orderRepository.Delete(order);

        await _orderRepository.SaveChangesAsync();
    }
}