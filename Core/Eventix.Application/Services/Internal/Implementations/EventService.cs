using AutoMapper;
using Eventix.Application.Dtos.Event.Request;
using Eventix.Application.Dtos.Event.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class EventService : IEventService
{
    private readonly IEventRepository _eventRepository;
    private readonly ICategoryRepository _categoryRepository;
    private readonly IOrganizerRepository _organizerRepository;
    private readonly IVenueRepository _venueRepository;
    private readonly IHallRepository _hallRepository;
    private readonly IMapper _mapper;

    public EventService(
        IEventRepository eventRepository,
        ICategoryRepository categoryRepository,
        IOrganizerRepository organizerRepository,
        IVenueRepository venueRepository,
        IHallRepository hallRepository,
        IMapper mapper)
    {
        _eventRepository = eventRepository;
        _categoryRepository = categoryRepository;
        _organizerRepository = organizerRepository;
        _venueRepository = venueRepository;
        _hallRepository = hallRepository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync(CreateEventDto dto)
    {
        if (!await _categoryRepository.AnyAsync(x => x.Id == dto.CategoryId))
            throw new NotFoundException("Category not found.");

        if (!await _organizerRepository.AnyAsync(x => x.Id == dto.OrganizerId))
            throw new NotFoundException("Organizer not found.");

        if (!await _venueRepository.AnyAsync(x => x.Id == dto.VenueId))
            throw new NotFoundException("Venue not found.");

        if (!await _hallRepository.AnyAsync(x => x.Id == dto.HallId))
            throw new NotFoundException("Hall not found.");

        Event entity = _mapper.Map<Event>(dto);

        await _eventRepository.AddAsync(entity);
        await _eventRepository.SaveChangesAsync();

        return new ApiResponse(201, entity, "Event created successfully.");
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var events = await _eventRepository.GetAllAsync();

        var data = _mapper.Map<List<GetEventListDto>>(events);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var entity = await _eventRepository.GetByIdAsync(id);

        if (entity is null)
            throw new NotFoundException("Event not found.");

        var data = _mapper.Map<GetEventDetailDto>(entity);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> UpdateAsync(UpdateEventDto dto)
    {
        var entity = await _eventRepository.GetByIdAsync(dto.Id);

        if (entity is null)
            throw new NotFoundException("Event not found.");

        if (!await _categoryRepository.AnyAsync(x => x.Id == dto.CategoryId))
            throw new NotFoundException("Category not found.");

        if (!await _organizerRepository.AnyAsync(x => x.Id == dto.OrganizerId))
            throw new NotFoundException("Organizer not found.");

        if (!await _venueRepository.AnyAsync(x => x.Id == dto.VenueId))
            throw new NotFoundException("Venue not found.");

        if (!await _hallRepository.AnyAsync(x => x.Id == dto.HallId))
            throw new NotFoundException("Hall not found.");

        _mapper.Map(dto, entity);

        _eventRepository.Update(entity);

        await _eventRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Event updated successfully.");
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var entity = await _eventRepository.GetByIdAsync(id);

        if (entity is null)
            throw new NotFoundException("Event not found.");

        _eventRepository.Delete(entity);

        await _eventRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Event deleted successfully.");
    }

    public async Task<ApiResponse> SearchAsync(string keyword)
    {
        var events = await _eventRepository.GetAllAsync(x =>
            x.Title.ToLower().Contains(keyword.ToLower()));

        var data = _mapper.Map<List<GetEventListDto>>(events);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByCategoryAsync(Guid categoryId)
    {
        var events = await _eventRepository.GetAllAsync(x => x.CategoryId == categoryId);

        var data = _mapper.Map<List<GetEventListDto>>(events);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetUpcomingEventsAsync()
    {
        var events = await _eventRepository.GetAllAsync(x => x.StartDate >= DateTime.UtcNow);

        var data = _mapper.Map<List<GetEventListDto>>(events);

        return new ApiResponse(200, data, null);
    }
}