using AutoMapper;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Common;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class GenericService<TEntity, TCreateDto, TUpdateDto, TListDto, TDetailDto>
    : IGenericService<TCreateDto, TUpdateDto, TListDto, TDetailDto>
    where TEntity : BaseEntity, new()
{
    protected readonly IRepository<TEntity> _repository;
    protected readonly IMapper _mapper;

    public GenericService(IRepository<TEntity> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<ApiResponse> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();

        var data = _mapper.Map<List<TListDto>>(entities);

        return new ApiResponse(200, data, "Success");
    }

    public virtual async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        if (entity is null)
            throw new NotFoundException($"{typeof(TEntity).Name} not found.");

        var data = _mapper.Map<TDetailDto>(entity);

        return new ApiResponse(200, data, "Success");
    }

    public virtual async Task<ApiResponse> CreateAsync(TCreateDto dto)
    {
        var entity = _mapper.Map<TEntity>(dto);

        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();

        return new ApiResponse(201, null, "Created successfully.");
    }

    public virtual async Task<ApiResponse> UpdateAsync(TUpdateDto dto)
    {
        var entity = _mapper.Map<TEntity>(dto);

        _repository.Update(entity);

        await _repository.SaveChangesAsync();

        return new ApiResponse(200, null, "Updated successfully.");
    }

    public virtual async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        if (entity is null)
            throw new NotFoundException($"{typeof(TEntity).Name} not found.");

        _repository.Delete(entity);

        await _repository.SaveChangesAsync();

        return new ApiResponse(200, null, "Deleted successfully.");
    }
}