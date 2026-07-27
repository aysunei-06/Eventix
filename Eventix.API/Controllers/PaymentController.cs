using Eventix.Application.Services.External.Interfaces;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Eventix.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
public class PaymentController : ControllerBase
{
    private readonly IPaymentService _paymentService;

    public PaymentController(IPaymentService paymentService)
    {
        _paymentService = paymentService;
    }

    [HttpPost("checkout/{orderId}")]
    public async Task<IActionResult> Checkout(Guid orderId)
    {
        var result = await _paymentService.CreateCheckoutSessionAsync(orderId);

        return StatusCode(result.StatusCode, result);
    }
    [HttpPost("confirm/{sessionId}")]
    public async Task<IActionResult> Confirm(string sessionId)
    {
        var result = await _paymentService.ConfirmPaymentAsync(sessionId);

        return StatusCode(result.StatusCode, result);
    }
}