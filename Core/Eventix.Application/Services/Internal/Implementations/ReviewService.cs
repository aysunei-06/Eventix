using AutoMapper;
using Eventix.Application.Dtos.Review.Request;
using Eventix.Application.Dtos.Review.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class ReviewService : IReviewService
{
    private readonly IReviewRepository _reviewRepository;
    private readonly IEventRepository _eventRepository;
    private readonly IMapper _mapper;

    public ReviewService(
        IReviewRepository reviewRepository,
        IEventRepository eventRepository,
        IMapper mapper)
    {
        _reviewRepository = reviewRepository;
        _eventRepository = eventRepository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync(CreateReviewDto dto)
    {
        bool eventExists = await _eventRepository.AnyAsync(x => x.Id == dto.EventId);

        if (!eventExists)
            throw new NotFoundException("Event not found.");

        Review review = _mapper.Map<Review>(dto);

        await _reviewRepository.AddAsync(review);
        await _reviewRepository.SaveChangesAsync();

        return new ApiResponse(201, review, "Review created successfully.");
    }

    public async Task<ApiResponse> GetAllAsync(Guid eventId)
    {
        var reviews = await _reviewRepository.GetAllAsync(x => x.EventId == eventId);

        var data = _mapper.Map<List<GetReviewListDto>>(reviews);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var review = await _reviewRepository.GetByIdAsync(id);

        if (review is null)
            throw new NotFoundException("Review not found.");

        var data = _mapper.Map<GetReviewDetailDto>(review);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> UpdateAsync(UpdateReviewDto dto)
    {
        var review = await _reviewRepository.GetByIdAsync(dto.Id);

        if (review is null)
            throw new NotFoundException("Review not found.");

        _mapper.Map(dto, review);

        _reviewRepository.Update(review);

        await _reviewRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Review updated successfully.");
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var review = await _reviewRepository.GetByIdAsync(id);

        if (review is null)
            throw new NotFoundException("Review not found.");

        _reviewRepository.Delete(review);

        await _reviewRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Review deleted successfully.");
    }
}