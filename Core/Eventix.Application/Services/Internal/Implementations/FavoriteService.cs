using AutoMapper;
using Eventix.Application.Dtos.Favorite.Request;
using Eventix.Application.Dtos.Favorite.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class FavoriteService : IFavoriteService
{
    private readonly IFavoriteRepository _favoriteRepository;
    private readonly IMapper _mapper;

    public FavoriteService(
        IFavoriteRepository favoriteRepository,
        IMapper mapper)
    {
        _favoriteRepository = favoriteRepository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync(CreateFavoriteDto dto)
    {
        Favorite favorite = _mapper.Map<Favorite>(dto);

        await _favoriteRepository.AddAsync(favorite);

        await _favoriteRepository.SaveChangesAsync();

        return new ApiResponse(201, favorite, "Added to favorites.");
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var favorites = await _favoriteRepository.GetAllAsync();

        return new ApiResponse(
            200,
            _mapper.Map<List<GetFavoriteListDto>>(favorites),
            null);
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var favorite = await _favoriteRepository.GetByIdAsync(id);

        if (favorite is null)
            throw new NotFoundException("Favorite not found.");

        _favoriteRepository.Delete(favorite);

        await _favoriteRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Removed from favorites.");
    }
}