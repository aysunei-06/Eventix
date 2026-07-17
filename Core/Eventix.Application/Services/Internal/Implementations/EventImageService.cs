using AutoMapper;
using Eventix.Application.Dtos.EventImage.Request;
using Eventix.Application.Dtos.EventImage.Response;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;

namespace Eventix.Application.Services.Internal.Implementations;

public class EventImageService : IEventImageService
{
    private readonly IEventImageRepository _repository;
    private readonly IMapper _mapper;

    public EventImageService(IEventImageRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task CreateAsync(CreateEventImageDto dto)
    {
        var entity = _mapper.Map<EventImage>(dto);

        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
    }

    public async Task<List<GetEventImageListDto>> GetAllAsync(Guid eventId)
    {
        var entities = await _repository.GetAllAsync(x => x.EventId == eventId);

        return _mapper.Map<List<GetEventImageListDto>>(entities);
    }

    public async Task<GetEventImageDetailDto> GetByIdAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        if (entity is null)
            throw new Exception("Image not found.");

        return _mapper.Map<GetEventImageDetailDto>(entity);
    }

    public async Task UpdateAsync(UpdateEventImageDto dto)
    {
        var entity = await _repository.GetByIdAsync(dto.Id);

        if (entity is null)
            throw new Exception("Image not found.");

        _mapper.Map(dto, entity);

        _repository.Update(entity);

        await _repository.SaveChangesAsync();
    }

    public async Task DeleteAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        if (entity is null)
            throw new Exception("Image not found.");

        _repository.Delete(entity);

        await _repository.SaveChangesAsync();
    }
}