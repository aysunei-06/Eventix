using AutoMapper;
using Eventix.Application.Dtos.Payment.Response;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Enums;
using Eventix.Domain.Interfaces.Repositories;

namespace Eventix.Application.Services.Internal.Implementations;

public class PaymentService : IPaymentService
{
    private readonly IPaymentRepository _paymentRepository;
    private readonly IMapper _mapper;

    public PaymentService(IPaymentRepository paymentRepository, IMapper mapper)
    {
        _paymentRepository = paymentRepository;
        _mapper = mapper;
    }

    public async Task<List<GetPaymentListDto>> GetAllAsync()
    {
        var payments = await _paymentRepository.GetAllAsync();

        return _mapper.Map<List<GetPaymentListDto>>(payments);
    }

    public async Task<GetPaymentDetailDto> GetByIdAsync(Guid id)
    {
        var payment = await _paymentRepository.GetByIdAsync(id);

        if (payment is null)
            throw new Exception("Payment not found.");

        return _mapper.Map<GetPaymentDetailDto>(payment);
    }

    public async Task VerifyPaymentAsync(Guid paymentId)
    {
        var payment = await _paymentRepository.GetByIdAsync(paymentId);

        if (payment is null)
            throw new Exception("Payment not found.");

        payment.Status = PaymentStatus.Success;

        _paymentRepository.Update(payment);

        await _paymentRepository.SaveChangesAsync();
    }
}