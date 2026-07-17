using AutoMapper;
using Eventix.Application.Dtos.EventImage.Request;
using Eventix.Application.Dtos.EventImage.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class EventImageService : IEventImageService
{
    private readonly IEventImageRepository _eventImageRepository;
    private readonly IEventRepository _eventRepository;
    private readonly IMapper _mapper;

    public EventImageService(
        IEventImageRepository eventImageRepository,
        IEventRepository eventRepository,
        IMapper mapper)
    {
        _eventImageRepository = eventImageRepository;
        _eventRepository = eventRepository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync(CreateEventImageDto dto)
    {
        bool eventExists = await _eventRepository.AnyAsync(x => x.Id == dto.EventId);

        if (!eventExists)
            throw new NotFoundException("Event not found.");

        EventImage entity = _mapper.Map<EventImage>(dto);

        await _eventImageRepository.AddAsync(entity);
        await _eventImageRepository.SaveChangesAsync();

        return new ApiResponse(201, entity, "Event image created successfully.");
    }

    public async Task<ApiResponse> GetAllAsync(Guid eventId)
    {
        var images = await _eventImageRepository.GetAllAsync(x => x.EventId == eventId);

        var data = _mapper.Map<List<GetEventImageListDto>>(images);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var image = await _eventImageRepository.GetByIdAsync(id);

        if (image is null)
            throw new NotFoundException("Event image not found.");

        var data = _mapper.Map<GetEventImageDetailDto>(image);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> UpdateAsync(UpdateEventImageDto dto)
    {
        var image = await _eventImageRepository.GetByIdAsync(dto.Id);

        if (image is null)
            throw new NotFoundException("Event image not found.");

        bool eventExists = await _eventRepository.AnyAsync(x => x.Id == dto.EventId);

        if (!eventExists)
            throw new NotFoundException("Event not found.");

        _mapper.Map(dto, image);

        _eventImageRepository.Update(image);

        await _eventImageRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Event image updated successfully.");
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var image = await _eventImageRepository.GetByIdAsync(id);

        if (image is null)
            throw new NotFoundException("Event image not found.");

        _eventImageRepository.Delete(image);

        await _eventImageRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Event image deleted successfully.");
    }
}