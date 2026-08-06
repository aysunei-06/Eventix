using AutoMapper;
using Eventix.Application.Dtos.Order.Request;
using Eventix.Application.Dtos.Order.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Enums;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Shopify.Application.Responses;
using System.Security.Claims;

namespace Eventix.Application.Services.Internal.Implementations;

public class OrderService : IOrderService
{
    private readonly IOrderRepository _orderRepository;
    private readonly ICartRepository _cartRepository;
    private readonly IMapper _mapper;
    private readonly UserManager<AppUser> _userManager;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public OrderService(
     IOrderRepository orderRepository,
     ICartRepository cartRepository,
     UserManager<AppUser> userManager,
     IHttpContextAccessor httpContextAccessor,
     IMapper mapper)
    {
        _orderRepository = orderRepository;
        _cartRepository = cartRepository;
        _userManager = userManager;
        _httpContextAccessor = httpContextAccessor;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync()
    {
        var user = await GetCurrentUserAsync();

        var cart = await _cartRepository.GetAsync(
    x => x.UserId == user.Id,
    include: q => q
        .Include(x => x.CartItems)
        .ThenInclude(x => x.Seat)
        .ThenInclude(x => x.TicketType),
    enableTracking: true);

        Console.WriteLine($"UserId = {user.Id}");

        if (cart == null)
        {
            Console.WriteLine("Cart = NULL");
        }
        else
        {
            Console.WriteLine($"CartId = {cart.Id}");
            Console.WriteLine($"Items = {cart.CartItems.Count}");
        }

        Order order = new()
        {
            UserId = user.Id,
            Status = OrderStatus.Pending,
            OrderDate = DateTime.UtcNow,
            TotalPrice = 0
        };

        foreach (var item in cart.CartItems)
        {
            order.OrderItems.Add(new OrderItem
            {
                SeatId = item.SeatId,
                Price = item.Seat.TicketType.Price
            });

            order.TotalPrice += item.Seat.TicketType.Price * item.Quantity;
        }

        await _orderRepository.AddAsync(order);

        cart.CartItems.Clear();

        await _orderRepository.SaveChangesAsync();

        return new ApiResponse
        {
            StatusCode = 201,
            Message = "Order created successfully.",
            Data = order.Id
        };
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var orders = await _orderRepository.GetAllAsync();

        var data = _mapper.Map<List<GetOrderListDto>>(orders);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var order = await _orderRepository.GetByIdAsync(
    id,
    include: q => q
        .Include(x => x.OrderItems)
            .ThenInclude(x => x.Seat)
                .ThenInclude(x => x.TicketType)
                    .ThenInclude(x => x.Event)
);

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
    private async Task<AppUser> GetCurrentUserAsync()
    {
        var userId = _httpContextAccessor.HttpContext?
            .User
            .FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrWhiteSpace(userId))
            throw new Exception("User not found.");

        var user = await _userManager.FindByIdAsync(userId);

        if (user == null)
            throw new Exception("User not found.");

        return user;
    }
    public async Task<ApiResponse> GetMyOrdersAsync()
    {
        var user = await GetCurrentUserAsync();

        var orders = await _orderRepository.GetAllAsync(
            predicate: x => x.UserId == user.Id,
            include: q => q
                .Include(x => x.OrderItems)
                    .ThenInclude(x => x.Seat)
                        .ThenInclude(x => x.TicketType)
                            .ThenInclude(x => x.Event)
        );

        var data = _mapper.Map<List<GetOrderListDto>>(orders);

        return new ApiResponse(200, data, null);
    }
}