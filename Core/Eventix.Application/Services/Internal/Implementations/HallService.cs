using Eventix.Application.Exceptions;
using Eventix.Domain.Enums;
using Eventix.Domain.Interfaces;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.EntityFrameworkCore;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class HallService : IHallService
{
    private readonly IHallRepository _hallRepository;
    private readonly IMapper _mapper;
    private readonly ISeatRepository _seatRepository;

    public HallService(
        IHallRepository hallRepository,
        ISeatRepository seatRepository,
        IMapper mapper)
    {
        _hallRepository = hallRepository;
        _seatRepository = seatRepository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync(CreateHallDto dto)
    {
        Hall hall = _mapper.Map<Hall>(dto);

        await _hallRepository.AddAsync(hall);
        await _hallRepository.SaveChangesAsync();

        var seats = new List<Seat>();

        int columns = 10;
        int rows = (int)Math.Ceiling((double)hall.Capacity / columns);

        int seatNumber = 1;

        for (int r = 0; r < rows; r++)
        {
            string row = ((char)('A' + r)).ToString();

            for (int c = 1; c <= columns; c++)
            {
                if (seatNumber > hall.Capacity)
                    break;

                seats.Add(new Seat
                {
                    Row = row,
                    Number = c,
                    HallId = hall.Id,
                    IsAvailable = true,
                    Status = SeatStatus.Available
                });

                seatNumber++;
            }
        }

        await _seatRepository.AddRangeAsync(seats);
        await _seatRepository.SaveChangesAsync();

        return new ApiResponse(201, hall, "Hall created successfully.");
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var halls = await _hallRepository.GetAllAsync(
             include: q => q.Include(x => x.Venue)
         );

        var data = _mapper.Map<List<GetHallListDto>>(halls);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var hall = await _hallRepository.GetByIdAsync(
            id,
            include: q => q.Include(x => x.Venue)
        );

        if (hall is null)
            throw new NotFoundException("Hall not found.");

        var data = _mapper.Map<GetHallDetailDto>(hall);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> UpdateAsync(UpdateHallDto dto)
    {
        var hall = await _hallRepository.GetByIdAsync(dto.Id);

        if (hall is null)
            throw new NotFoundException("Hall not found.");

        _mapper.Map(dto, hall);

        _hallRepository.Update(hall);
        await _hallRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Updated successfully.");
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var hall = await _hallRepository.GetByIdAsync(id);

        if (hall is null)
            throw new NotFoundException("Hall not found.");

        _hallRepository.Delete(hall);
        await _hallRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Deleted successfully.");
    }
}