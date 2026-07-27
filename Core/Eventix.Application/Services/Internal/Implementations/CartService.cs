using Eventix.Application.Dtos.Cart.Request;
using Eventix.Application.Dtos.Cart.Response;
using Eventix.Application.Services.External.Interfaces;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Shopify.Application.Responses;
using System.Security.Claims;

namespace Eventix.Application.Services.Internal.Implementations;

public class CartService(
    ICartRepository cartRepository,
    UserManager<AppUser> userManager,
    IHttpContextAccessor httpContextAccessor,
    ISeatRepository seatRepository)
    : ICartService
{
    private async Task<AppUser> GetCurrentUserAsync()
    {
        var userId = httpContextAccessor.HttpContext?
            .User
            .FindFirstValue(ClaimTypes.NameIdentifier);

        if (string.IsNullOrWhiteSpace(userId))
            throw new Exception("User not found.");

        var user = await userManager.FindByIdAsync(userId);

        if (user == null)
            throw new Exception("User not found.");

        return user;
    }

    public async Task<ApiResponse> GetCartAsync()
    {
        var user = await GetCurrentUserAsync();

        var cart = await cartRepository.GetAsync(
            x => x.UserId == user.Id,
            include: q => q
    .Include(x => x.CartItems)
        .ThenInclude(x => x.Seat)
            .ThenInclude(x => x.TicketType)
                .ThenInclude(x => x.Event),
            enableTracking: false);

        if (cart == null)
        {
            return new ApiResponse
            {
                StatusCode = 200,
                Data = new CartResponseDto()
            };
        }

        CartResponseDto response = new()
        {
            Items = new(),
            TotalPrice = 0
        };

        foreach (var item in cart.CartItems)
        {
            response.Items.Add(new CartItemResponseDto
            {
                SeatId = item.SeatId,
                SeatNumber = $"{item.Seat.Row}-{item.Seat.Number}",
                EventName = item.Seat.TicketType.Event.Name,
                Price = item.Seat.TicketType.Price,
                Quantity = item.Quantity
            });

            response.TotalPrice +=
                item.Seat.TicketType.Price * item.Quantity;
        }

        return new ApiResponse
        {
            StatusCode = 200,
            Message = "Cart loaded successfully.",
            Data = response
        };
    }
    public async Task<ApiResponse> AddToCartAsync(CreateCartItemDto dto)
    {
        var user = await GetCurrentUserAsync();

        var seat = await seatRepository.GetAsync(
            x => x.Id == dto.SeatId,
            include: q => q
                .Include(x => x.TicketType)
                .ThenInclude(x => x.Event),
            enableTracking: true);

        if (seat == null)
        {
            return new ApiResponse
            {
                StatusCode = 404,
                Message = "Seat not found."
            };
        }

        if (!seat.IsAvailable)
        {
            return new ApiResponse
            {
                StatusCode = 400,
                Message = "Seat is not available."
            };
        }

        var cart = await cartRepository.GetAsync(
            x => x.UserId == user.Id,
            include: q => q.Include(x => x.CartItems),
            enableTracking: true);

        if (cart == null)
        {
            cart = new Cart
            {
                UserId = user.Id
            };

            await cartRepository.AddAsync(cart);
            await cartRepository.SaveChangesAsync();
        }

        bool exists = cart.CartItems.Any(x => x.SeatId == dto.SeatId);

        if (exists)
        {
            return new ApiResponse
            {
                StatusCode = 400,
                Message = "Seat is already in cart."
            };
        }

        cart.CartItems.Add(new CartItem
        {
            CartId = cart.Id,
            SeatId = dto.SeatId,
            Quantity = dto.Quantity
        });

        cartRepository.Update(cart);

        await cartRepository.SaveChangesAsync();

        return new ApiResponse
        {
            StatusCode = 200,
            Message = "Seat added to cart successfully."
        };
    }
    public async Task<ApiResponse> RemoveFromCartAsync(Guid seatId)
    {
        var user = await GetCurrentUserAsync();

        var cart = await cartRepository.GetAsync(
            x => x.UserId == user.Id,
            include: q => q.Include(x => x.CartItems),
            enableTracking: true);

        if (cart == null)
        {
            return new ApiResponse
            {
                StatusCode = 404,
                Message = "Cart not found."
            };
        }

        var item = cart.CartItems
            .FirstOrDefault(x => x.SeatId == seatId);

        if (item == null)
        {
            return new ApiResponse
            {
                StatusCode = 404,
                Message = "Seat not found in cart."
            };
        }

        cart.CartItems.Remove(item);

        cartRepository.Update(cart);

        await cartRepository.SaveChangesAsync();

        return new ApiResponse
        {
            StatusCode = 200,
            Message = "Seat removed from cart successfully."
        };
    }
    public async Task<ApiResponse> ClearCartAsync()
    {
        var user = await GetCurrentUserAsync();

        var cart = await cartRepository.GetAsync(
            x => x.UserId == user.Id,
            include: q => q.Include(x => x.CartItems),
            enableTracking: true);

        if (cart == null)
        {

            return new ApiResponse
            {
                StatusCode = 404,
                Message = "Cart not found."
            };
        }

        cart.CartItems.Clear();

        cartRepository.Update(cart);

        await cartRepository.SaveChangesAsync();

        return new ApiResponse
        {
            StatusCode = 200,
            Message = "Cart cleared successfully."
        };
    }
}