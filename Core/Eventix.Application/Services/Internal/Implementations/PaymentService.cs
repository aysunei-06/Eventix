using Eventix.Application.Dtos.Cart.Response;
using Eventix.Application.Services.External.Interfaces;
using Eventix.Application.Services.Internal.Implementations;
using Eventix.Application.Settings;
using Eventix.Domain.Enums;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Shopify.Application.Responses;
using Stripe;
using Stripe.Checkout;

namespace Eventix.Application.Services.External.Implementations;

public class PaymentService : IPaymentService
{
    private readonly ISeatRepository _seatRepository;
    private readonly ITicketRepository _ticketRepository;
    private readonly IPaymentRepository _paymentRepository;
    private readonly StripeSettings _stripe;
    private readonly IOrderRepository _orderRepository;

    public PaymentService(
        IOptions<StripeSettings> stripeOptions,
        IOrderRepository orderRepository,
        ISeatRepository seatRepository,
        ITicketRepository ticketRepository,
        IPaymentRepository paymentRepository)
    {
        _stripe = stripeOptions.Value;

        _orderRepository = orderRepository;
        _seatRepository = seatRepository;
        _ticketRepository = ticketRepository;
        _paymentRepository = paymentRepository;

        StripeConfiguration.ApiKey = _stripe.SecretKey;
    }

    public async Task<ApiResponse> ConfirmPaymentAsync(string sessionId)
    {
        var sessionService = new SessionService();

        var session = await sessionService.GetAsync(sessionId);

        if (session.PaymentStatus != "paid")
        {
            return new ApiResponse
            {
                StatusCode = 400,
                Message = "Payment not completed."
            };
        }

        var orderId = Guid.Parse(session.Metadata["OrderId"]);

        var order = await _orderRepository.GetByIdAsync(
            orderId,
            include: q => q
                .Include(x => x.OrderItems)
                    .ThenInclude(x => x.Seat)
                        .ThenInclude(x => x.TicketType)
                            .ThenInclude(x => x.Event));

        if (order == null)
        {
            return new ApiResponse
            {
                StatusCode = 404,
                Message = "Order not found."
            };
        }

        order.Status = OrderStatus.Completed;

        await _paymentRepository.AddAsync(new Payment
        {
            OrderId = order.Id,
            Amount = order.TotalPrice,
            TransactionId = session.PaymentIntentId!,
            Status = PaymentStatus.Completed
        });

        foreach (var item in order.OrderItems)
        {
            item.Seat.IsAvailable = false;

            await _ticketRepository.AddAsync(new Ticket
            {
                SeatId = item.SeatId,
                TicketTypeId = item.Seat.TicketTypeId,
                Status = TicketStatus.Active,
                QrCode = Guid.NewGuid().ToString()
            });
        }

        await _orderRepository.SaveChangesAsync();

        return new ApiResponse
        {
            StatusCode = 200,
            Message = "Payment confirmed successfully.",
            Data = new
            {
                EventId = order.OrderItems.First().Seat.TicketType.EventId
            }
        };
    }
    public async Task<ApiResponse> CreateCheckoutSessionAsync(Guid orderId)
    {
        var order = await _orderRepository.GetByIdAsync(
            orderId,
            include: q => q
                .Include(x => x.OrderItems)
                    .ThenInclude(x => x.Seat)
                        .ThenInclude(x => x.TicketType)
                            .ThenInclude(x => x.Event)
        );

        if (order == null)
        {
            return new ApiResponse
            {
                StatusCode = 404,
                Message = "Order not found."
            };
        }

        var lineItems = new List<SessionLineItemOptions>();

        foreach (var item in order.OrderItems)
        {
            lineItems.Add(new SessionLineItemOptions
            {
                Quantity = 1,

                PriceData = new SessionLineItemPriceDataOptions
                {
                    Currency = "azn",

                    UnitAmountDecimal = item.Price * 100,

                    ProductData = new SessionLineItemPriceDataProductDataOptions
                    {
                        Name = item.Seat.TicketType.Event.Name,

                        Description = $"Seat {item.Seat.Row}-{item.Seat.Number}"
                    }
                }
            });
        }

        var options = new SessionCreateOptions
        {
            Mode = "payment",

            SuccessUrl = "http://localhost:5173/payment/success?session_id={CHECKOUT_SESSION_ID}",

            CancelUrl = "http://localhost:5173/payment/cancel",

            LineItems = lineItems,

            Metadata = new Dictionary<string, string>
    {
        { "OrderId", order.Id.ToString() }
    }
        };

        var service = new SessionService();

        var session = await service.CreateAsync(options);

        return new ApiResponse
        {
            StatusCode = 200,
            Data = session.Url
        };
    }
}