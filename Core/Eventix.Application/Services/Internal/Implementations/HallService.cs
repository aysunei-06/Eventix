using Eventix.Application.Exceptions;
using Eventix.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class HallService : IHallService
{
    private readonly IHallRepository _hallRepository;
    private readonly IMapper _mapper;

    public HallService(IHallRepository hallRepository, IMapper mapper)
    {
        _hallRepository = hallRepository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync(CreateHallDto dto)
    {
        Hall hall = _mapper.Map<Hall>(dto);

        await _hallRepository.AddAsync(hall);
        await _hallRepository.SaveChangesAsync();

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