using AutoMapper;
using Eventix.Application.Dtos.Venue.Request;
using Eventix.Application.Dtos.Venue.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Entities;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class VenueService : IVenueService
{
    private readonly IVenueRepository _repository;
    private readonly IMapper _mapper;

    public VenueService(IVenueRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync(CreateVenueDto dto)
    {
        var venue = _mapper.Map<Venue>(dto);

        await _repository.AddAsync(venue);
        await _repository.SaveChangesAsync();

        return new ApiResponse(201, venue, "Venue created.");
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        return new ApiResponse(
            200,
            _mapper.Map<List<GetVenueListDto>>(await _repository.GetAllAsync()),
            null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var venue = await _repository.GetByIdAsync(id)
            ?? throw new NotFoundException("Venue not found.");

        return new ApiResponse(200, _mapper.Map<GetVenueDetailDto>(venue), null);
    }

    public async Task<ApiResponse> UpdateAsync(UpdateVenueDto dto)
    {
        var venue = await _repository.GetByIdAsync(dto.Id)
            ?? throw new NotFoundException("Venue not found.");

        _mapper.Map(dto, venue);

        _repository.Update(venue);
        await _repository.SaveChangesAsync();

        return new ApiResponse(200, null, "Updated successfully.");
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var venue = await _repository.GetByIdAsync(id)
            ?? throw new NotFoundException("Venue not found.");

        _repository.Delete(venue);
        await _repository.SaveChangesAsync();

        return new ApiResponse(200, null, "Deleted successfully.");
    }
}