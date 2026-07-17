using Eventix.Application.Dtos.Payment.Response;

public interface IPaymentService
{
    Task<List<GetPaymentListDto>> GetAllAsync();

    Task<GetPaymentDetailDto> GetByIdAsync(Guid id);

    Task VerifyPaymentAsync(Guid paymentId);
}