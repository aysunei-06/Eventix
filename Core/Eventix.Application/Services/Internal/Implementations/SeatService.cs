using AutoMapper;
using Eventix.Application.Dtos.Seat.Request;
using Eventix.Application.Dtos.Seat.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.EntityFrameworkCore;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class SeatService : ISeatService
{
    private readonly ISeatRepository _seatRepository;
    private readonly IMapper _mapper;

    public SeatService(ISeatRepository seatRepository, IMapper mapper)
    {
        _seatRepository = seatRepository;
        _mapper = mapper;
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
            include: q => q.Include(x => x.TicketType)
        );

        var data = _mapper.Map<List<GetSeatListDto>>(seats);

        return new ApiResponse
        {
            StatusCode = 200,
            Data = data
        };
    }
}