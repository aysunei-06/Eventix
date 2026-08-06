using AutoMapper;
using Eventix.Application.Dtos.Review.Request;
using Eventix.Application.Dtos.Review.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Shopify.Application.Responses;
using System.Security.Claims;

namespace Eventix.Application.Services.Internal.Implementations;

public class ReviewService : IReviewService
{
    private readonly IReviewRepository _reviewRepository;
    private readonly IMapper _mapper;
    private readonly UserManager<AppUser> _userManager;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public ReviewService(
        IReviewRepository reviewRepository,
        IMapper mapper,
        UserManager<AppUser> userManager,
        IHttpContextAccessor httpContextAccessor)
    {
        _reviewRepository = reviewRepository;
        _mapper = mapper;
        _userManager = userManager;
        _httpContextAccessor = httpContextAccessor;
    }

    public async Task<ApiResponse> CreateAsync(CreateReviewDto dto)
    {
        var user = await GetCurrentUserAsync();

        var review = _mapper.Map<Review>(dto);

        review.UserId = user.Id;

        await _reviewRepository.AddAsync(review);
        await _reviewRepository.SaveChangesAsync();

        review.User = user;

        var data = _mapper.Map<GetReviewDetailDto>(review);

        return new ApiResponse(201, data, "Review created successfully.");
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var reviews = await _reviewRepository.GetAllAsync();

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
}