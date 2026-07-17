using Eventix.Application.Dtos.Review.Request;
using Eventix.Application.Dtos.Review.Response;

public interface IReviewService
{
    Task<List<GetReviewListDto>> GetAllAsync(Guid eventId);

    Task<GetReviewDetailDto> GetByIdAsync(Guid id);

    Task CreateAsync(CreateReviewDto dto);

    Task UpdateAsync(UpdateReviewDto dto);

    Task DeleteAsync(Guid id);
}