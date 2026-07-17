using AutoMapper;
using Eventix.Domain.Common;
using Eventix.Domain.Interfaces.Repositories;

namespace Eventix.Application.Services.Internal.Implementations;

public class GenericService<TEntity, TCreateDto, TUpdateDto, TListDto, TDetailDto>
    where TEntity : BaseEntity, new()
{
    protected readonly IRepository<TEntity> _repository;
    protected readonly IMapper _mapper;

    public GenericService(IRepository<TEntity> repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public virtual async Task<List<TListDto>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();

        return _mapper.Map<List<TListDto>>(entities);
    }

    public virtual async Task<TDetailDto> GetByIdAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        return _mapper.Map<TDetailDto>(entity);
    }

    public virtual async Task CreateAsync(TCreateDto dto)
    {
        var entity = _mapper.Map<TEntity>(dto);

        await _repository.AddAsync(entity);

        await _repository.SaveChangesAsync();
    }

    public virtual async Task UpdateAsync(TUpdateDto dto)
    {
        var entity = _mapper.Map<TEntity>(dto);

        _repository.Update(entity);

        await _repository.SaveChangesAsync();
    }

    public virtual async Task DeleteAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        _repository.Delete(entity!);

        await _repository.SaveChangesAsync();
    }
}