using AutoMapper;
using Eventix.Application.Dtos.Seat.Request;
using Eventix.Application.Dtos.Seat.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Enums;
using Eventix.Domain.Interfaces;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.EntityFrameworkCore;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class SeatService : ISeatService
{
    private readonly ISeatRepository _seatRepository;
    private readonly IMapper _mapper;
    private readonly ITicketTypeRepository _ticketTypeRepository;
    private readonly IHallRepository _hallRepository;

    public SeatService(ISeatRepository seatRepository, 
        IMapper mapper, 
        ITicketTypeRepository ticketTypeRepository,
        IHallRepository hallRepository)
    {
        _seatRepository = seatRepository;
        _mapper = mapper;
        _ticketTypeRepository = ticketTypeRepository;
        _hallRepository = hallRepository;
    }

    public async Task<ApiResponse> CreateAsync(CreateSeatDto dto)
    {
        Seat seat = _mapper.Map<Seat>(dto);

        await _seatRepository.AddAsync(seat);
        await _seatRepository.SaveChangesAsync();

        return new ApiResponse(201, seat, "Seat created successfully.");
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var seats = await _seatRepository.GetAllAsync(
            include: q => q.Include(x => x.TicketType)
        );

        var data = _mapper.Map<List<GetSeatListDto>>(seats);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var seat = await _seatRepository.GetByIdAsync(id);

        if (seat is null)
            throw new NotFoundException("Seat not found.");

        var data = _mapper.Map<GetSeatListDto>(seat);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> UpdateAsync(UpdateSeatDto dto)
    {
        var seat = await _seatRepository.GetByIdAsync(dto.Id);

        if (seat is null)
            throw new NotFoundException("Seat not found.");

        _mapper.Map(dto, seat);

        _seatRepository.Update(seat);
        await _seatRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Updated successfully.");
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var seat = await _seatRepository.GetByIdAsync(id);

        if (seat is null)
            throw new NotFoundException("Seat not found.");

        _seatRepository.Delete(seat);
        await _seatRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Deleted successfully.");
    }
    public async Task<ApiResponse> GetByEventAsync(Guid eventId)
    {
        var seats = await _seatRepository.GetAllAsync(
            predicate: x => x.TicketType.EventId == eventId,
            include: q => q.Include(x => x.TicketType)
        );

        var data = _mapper.Map<List<GetSeatListDto>>(seats);

        return new ApiResponse
        {
            StatusCode = 200,
            Data = data
        };
    }
    public async Task<ApiResponse> GenerateSeatsAsync(CreateSeatRangeDto dto)
    {
        var ticketType = await _ticketTypeRepository.GetByIdAsync(dto.TicketTypeId);

        if (ticketType == null)
            throw new NotFoundException("Ticket type not found.");

        var hall = await _hallRepository.GetByIdAsync(dto.HallId);

        if (hall == null)
            throw new NotFoundException("Hall not found.");

        var seats = new List<Seat>();

        for (int i = 1; i <= dto.SeatCount; i++)
        {
            seats.Add(new Seat
            {
                HallId = dto.HallId,
                TicketTypeId = dto.TicketTypeId,
                Row = dto.Row,
                Number = i,
                IsAvailable = true,
                Status = SeatStatus.Available
            });
        }

        await _seatRepository.AddRangeAsync(seats);
        await _seatRepository.SaveChangesAsync();

        return new ApiResponse(201, null, $"{dto.SeatCount} seats created successfully.");
    }
}