using AutoMapper;
using Eventix.Application.Dtos.Order.Request;
using Eventix.Application.Dtos.Order.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class OrderService : IOrderService
{
    private readonly IOrderRepository _orderRepository;
    private readonly IMapper _mapper;

    public OrderService(
        IOrderRepository orderRepository,
        IMapper mapper)
    {
        _orderRepository = orderRepository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync(CreateOrderDto dto)
    {
        Order order = _mapper.Map<Order>(dto);

        await _orderRepository.AddAsync(order);

        await _orderRepository.SaveChangesAsync();

        return new ApiResponse(201, order, "Order created successfully.");
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var orders = await _orderRepository.GetAllAsync();

        var data = _mapper.Map<List<GetOrderListDto>>(orders);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var order = await _orderRepository.GetByIdAsync(id);

        if (order is null)
            throw new NotFoundException("Order not found.");

        var data = _mapper.Map<GetOrderDetailDto>(order);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> CancelAsync(Guid id)
    {
        var order = await _orderRepository.GetByIdAsync(id);

        if (order is null)
            throw new NotFoundException("Order not found.");

        _orderRepository.Delete(order);

        await _orderRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Order cancelled successfully.");
    }
}