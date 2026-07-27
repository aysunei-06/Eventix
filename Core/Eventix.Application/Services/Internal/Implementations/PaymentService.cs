using Eventix.Application.Dtos.Cart.Response;
using Eventix.Application.Services.External.Interfaces;
using Eventix.Application.Services.Internal.Implementations;
using Eventix.Application.Settings;
using Microsoft.Extensions.Options;
using Shopify.Application.Responses;
using Stripe;
using Stripe.Checkout;

namespace Eventix.Application.Services.External.Implementations;

public class PaymentService : IPaymentService
{
    private readonly StripeSettings _stripe;
    private readonly ICartService _cartService;

    public PaymentService(
        IOptions<StripeSettings> stripeOptions,
        ICartService cartService)
    {
        _stripe = stripeOptions.Value;
        _cartService = cartService;

        StripeConfiguration.ApiKey = _stripe.SecretKey;
    }

    public async Task<ApiResponse> CreateCheckoutSessionAsync()
    {
        var cartResult = await _cartService.GetCartAsync();

        if (cartResult.Data is not CartResponseDto cart)
        {
            return new ApiResponse
            {
                StatusCode = 400,
                Message = "Cart is empty."
            };
        }

        var lineItems = new List<SessionLineItemOptions>();

        foreach (var item in cart.Items)
        {
            lineItems.Add(new SessionLineItemOptions
            {
                Quantity = item.Quantity,
                PriceData = new SessionLineItemPriceDataOptions
                {
                    Currency = "azn",
                    UnitAmountDecimal = item.Price * 100,
                    ProductData = new SessionLineItemPriceDataProductDataOptions
                    {
                        Name = item.EventName
                    }
                }
            });
        }

        var options = new SessionCreateOptions
        {
            Mode = "payment",
            SuccessUrl = "http://localhost:5173/payment-success",
            CancelUrl = "http://localhost:5173/cart",
            LineItems = lineItems
        };

        var sessionService = new SessionService();
        var session = await sessionService.CreateAsync(options);

        return new ApiResponse
        {
            StatusCode = 200,
            Data = session.Url
        };
    }
}