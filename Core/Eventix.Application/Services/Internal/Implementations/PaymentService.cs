using AutoMapper;
using Eventix.Application.Dtos.Payment.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Enums;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class PaymentService : IPaymentService
{
    private readonly IPaymentRepository _paymentRepository;
    private readonly IMapper _mapper;

    public PaymentService(
        IPaymentRepository paymentRepository,
        IMapper mapper)
    {
        _paymentRepository = paymentRepository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var payments = await _paymentRepository.GetAllAsync();

        var data = _mapper.Map<List<GetPaymentListDto>>(payments);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var payment = await _paymentRepository.GetByIdAsync(id);

        if (payment is null)
            throw new NotFoundException("Payment not found.");

        var data = _mapper.Map<GetPaymentDetailDto>(payment);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> VerifyPaymentAsync(Guid paymentId)
    {
        var payment = await _paymentRepository.GetByIdAsync(paymentId);

        if (payment is null)
            throw new NotFoundException("Payment not found.");

        if (payment.Status == PaymentStatus.Completed)
            throw new BadRequestException("Payment has already been verified.");

        payment.Status = PaymentStatus.Completed;

        _paymentRepository.Update(payment);

        await _paymentRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Payment verified successfully.");
    }
}