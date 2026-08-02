using Eventix.Application.Exceptions;
using Eventix.Application.Services.Background;
using Eventix.Application.Services.External.Interfaces;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Interfaces;
using Eventix.Domain.Interfaces.Repositories;
using Hangfire;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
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
    private readonly ISignalRNotificationService _signalRNotificationService;
    private readonly ITicketTypeRepository _ticketTypeRepository;
    private readonly IMailService _mailService;
    private readonly UserManager<AppUser> _userManager;

    public EventService(
     IEventRepository eventRepository,
     ICategoryRepository categoryRepository,
     IOrganizerRepository organizerRepository,
     IVenueRepository venueRepository,
     IHallRepository hallRepository,
     ITicketTypeRepository ticketTypeRepository,
     IMapper mapper,
     ISignalRNotificationService signalRNotificationService,
     IMailService mailService,
     UserManager<AppUser> userManager
        )
    {
        _eventRepository = eventRepository;
        _categoryRepository = categoryRepository;
        _organizerRepository = organizerRepository;
        _venueRepository = venueRepository;
        _hallRepository = hallRepository;
        _ticketTypeRepository = ticketTypeRepository;
        _mapper = mapper;
        _signalRNotificationService = signalRNotificationService;
        _mailService = mailService;
        _userManager = userManager;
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
        bool exists = await _eventRepository.AnyAsync(x =>
            x.Name.ToLower() == dto.Name.ToLower() &&
            x.StartDate == dto.StartDate);

        if (exists)
            throw new BadRequestException("An event with the same name and date already exists.");

        await _eventRepository.AddAsync(entity);
        await _eventRepository.SaveChangesAsync();

        BackgroundJob.Schedule<IEventNotificationJob>(
            job => job.NotifyTicketSaleStarted(entity.Id),
            entity.TicketSaleStart
        );

        await _signalRNotificationService.SendToAllAsync(
            $"{entity.Name} event has been added."
        );
        var users = _userManager.Users.ToList();

        foreach (var user in users)
        {
            if (string.IsNullOrWhiteSpace(user.Email))
                continue;

            _mailService.SendMail(
                user.Email,
                "🎉 New Event Added",
                $@"
                <h2>New Event Added</h2>

                <p>A new event has been added to Eventix.</p>

                <p><strong>{entity.Name}</strong></p>

                <p>{entity.Description}</p>

                <p><strong>Date:</strong> {entity.StartDate:dd.MM.yyyy HH:mm}</p>

                <p>Visit Eventix and book your ticket.</p>
                ");
        }

        var createdDto = _mapper.Map<GetEventDetailDto>(entity);

        return new ApiResponse
        {
            StatusCode = 201,
            Data = createdDto,
            Message = "Event created successfully."
        };
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var events = await _eventRepository.GetAllAsync(
                include: q => q.Include(x => x.Venue)
            );
        var data = _mapper.Map<List<GetEventListDto>>(events);

        return new ApiResponse
        {
            StatusCode = 200,
            Data = data
        };
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var entity = await _eventRepository.GetByIdAsync(
            id,
            include: q => q
                .Include(x => x.Category)
                .Include(x => x.Organizer)
                .Include(x => x.Venue)
                .Include(x => x.Hall)
        );

        if (entity is null)
            throw new NotFoundException("Event not found.");

        var data = _mapper.Map<GetEventDetailDto>(entity);

        return new ApiResponse
        {
            StatusCode = 200,
            Data = data
        };
    }

    public async Task<ApiResponse> UpdateAsync(UpdateEventDto dto)
    {
        var entity = await _eventRepository.GetByIdAsync(dto.Id, enableTracking: true);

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

        return new ApiResponse
        {
            StatusCode = 200,
            Message = "Event updated successfully."
        };
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var entity = await _eventRepository.GetByIdAsync(id, enableTracking: true);

        if (entity is null)
            throw new NotFoundException("Event not found.");

        entity.IsDeleted = true;

        _eventRepository.Update(entity);
        await _eventRepository.SaveChangesAsync();

        return new ApiResponse
        {
            StatusCode = 200,
            Message = "Event deleted successfully."
        };
    }
    public async Task<ApiResponse> SearchAsync(string keyword)
    {
        string term = keyword?.Trim().ToLower() ?? string.Empty;

        var events = await _eventRepository.GetAllAsync(x =>
            x.Name.ToLower().Contains(term));

        var data = _mapper.Map<List<GetEventListDto>>(events);

        return new ApiResponse
        {
            StatusCode = 200,
            Data = data
        };
    }

    public async Task<ApiResponse> GetByCategoryAsync(Guid categoryId)
    {
        var events = await _eventRepository.GetAllAsync(x => x.CategoryId == categoryId);
        var data = _mapper.Map<List<GetEventListDto>>(events);

        return new ApiResponse
        {
            StatusCode = 200,
            Data = data
        };
    }

    public async Task<ApiResponse> GetUpcomingEventsAsync()
    {
        var events = await _eventRepository.GetAllAsync(x => x.StartDate >= DateTime.UtcNow);
        var data = _mapper.Map<List<GetEventListDto>>(events);

        return new ApiResponse
        {
            StatusCode = 200,
            Data = data
        };
    }
}