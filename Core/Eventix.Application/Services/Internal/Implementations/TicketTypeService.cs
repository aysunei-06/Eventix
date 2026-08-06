using AutoMapper;
using Eventix.Application.Dtos.TicketType.Request;
using Eventix.Application.Dtos.TicketType.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class TicketTypeService : ITicketTypeService
{
    private readonly ITicketTypeRepository _repository;
    private readonly IMapper _mapper;
    private readonly IEventRepository _eventRepository;
    private readonly ISeatRepository _seatRepository;

    public TicketTypeService(
        ITicketTypeRepository repository,
        IEventRepository eventRepository,
        ISeatRepository seatRepository,
        IMapper mapper)
    {
        _repository = repository;
        _eventRepository = eventRepository;
        _seatRepository = seatRepository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync(CreateTicketTypeDto dto)
    {
        TicketType entity = _mapper.Map<TicketType>(dto);

        await _repository.AddAsync(entity);

        await _repository.SaveChangesAsync();

        return new ApiResponse(201, entity, "Created successfully.");
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var list = await _repository.GetAllAsync();

        return new ApiResponse(
            200,
            _mapper.Map<List<GetTicketTypeListDto>>(list),
            null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        if (entity is null)
            throw new NotFoundException("Ticket type not found.");

        return new ApiResponse(
            200,
            _mapper.Map<GetTicketTypeDetailDto>(entity),
            null);
    }

    public async Task<ApiResponse> UpdateAsync(UpdateTicketTypeDto dto)
    {
        var entity = await _repository.GetByIdAsync(dto.Id);

        if (entity is null)
            throw new NotFoundException("Ticket type not found.");

        _mapper.Map(dto, entity);

        _repository.Update(entity);

        await _repository.SaveChangesAsync();

        return new ApiResponse(200, null, "Updated successfully.");
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var entity = await _repository.GetByIdAsync(id);

        if (entity is null)
            throw new NotFoundException("Ticket type not found.");

        _repository.Delete(entity);

        await _repository.SaveChangesAsync();

        return new ApiResponse(200, null, "Deleted successfully.");
    }
}