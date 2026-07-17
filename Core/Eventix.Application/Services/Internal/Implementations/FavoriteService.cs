using AutoMapper;
using Eventix.Application.Dtos.Favorite.Request;
using Eventix.Application.Dtos.Favorite.Response;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;

namespace Eventix.Application.Services.Internal.Implementations;

public class FavoriteService : IFavoriteService
{
    private readonly IFavoriteRepository _repository;
    private readonly IMapper _mapper;

    public FavoriteService(IFavoriteRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task AddAsync(CreateFavoriteDto dto)
    {
        var entity = _mapper.Map<Favorite>(dto);

        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
    }

    public async Task<List<GetFavoriteListDto>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();

        return _mapper.Map<List<GetFavoriteListDto>>(entities);
    }

    public async Task RemoveAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        if (entity is null)
            throw new Exception("Favorite not found.");

        _repository.Delete(entity);

        await _repository.SaveChangesAsync();
    }
}