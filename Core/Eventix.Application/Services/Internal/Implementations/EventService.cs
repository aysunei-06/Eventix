using AutoMapper;
using Eventix.Application.Dtos.Event.Request;
using Eventix.Application.Dtos.Event.Response;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.EntityFrameworkCore;

namespace Eventix.Application.Services.Internal.Implementations;

public class EventService : IEventService
{
    private readonly IEventRepository _repository;
    private readonly IMapper _mapper;

    public EventService(IEventRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task CreateAsync(CreateEventDto dto)
    {
        var entity = _mapper.Map<Event>(dto);

        await _repository.AddAsync(entity);
        await _repository.SaveChangesAsync();
    }

    public async Task DeleteAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        if (entity is null)
            throw new Exception("Event not found.");

        _repository.Delete(entity);
        await _repository.SaveChangesAsync();
    }

    public async Task<List<GetEventListDto>> GetAllAsync()
    {
        var entities = await _repository.GetAllAsync();

        return _mapper.Map<List<GetEventListDto>>(entities);
    }

    public async Task<GetEventDetailDto> GetByIdAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        if (entity is null)
            throw new Exception("Event not found.");

        return _mapper.Map<GetEventDetailDto>(entity);
    }

    public async Task<List<GetEventListDto>> GetByCategoryAsync(Guid categoryId)
    {
        var entities = await _repository.GetAllAsync(x => x.CategoryId == categoryId);

        return _mapper.Map<List<GetEventListDto>>(entities);
    }

    public async Task<List<GetEventListDto>> GetUpcomingEventsAsync()
    {
        var entities = await _repository.GetAllAsync(x => x.StartDate > DateTime.UtcNow);

        return _mapper.Map<List<GetEventListDto>>(entities);
    }

    public async Task<List<GetEventListDto>> SearchAsync(string keyword)
    {
        var entities = await _repository.GetAllAsync(x => x.Title.Contains(keyword));

        return _mapper.Map<List<GetEventListDto>>(entities);
    }

    public async Task UpdateAsync(UpdateEventDto dto)
    {
        var entity = await _repository.GetByIdAsync(dto.Id);

        if (entity is null)
            throw new Exception("Event not found.");

        _mapper.Map(dto, entity);

        _repository.Update(entity);

        await _repository.SaveChangesAsync();
    }
}