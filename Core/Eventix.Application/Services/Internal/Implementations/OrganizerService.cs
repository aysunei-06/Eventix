using Eventix.Application.Exceptions;
using Eventix.Domain.Interfaces.Repositories;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class OrganizerService : IOrganizerService
{
    private readonly IOrganizerRepository _repository;
    private readonly IMapper _mapper;

    public OrganizerService(IOrganizerRepository repository, IMapper mapper)
    {
        _repository = repository;
        _mapper = mapper;
    }

    public async Task<ApiResponse> CreateAsync(CreateOrganizerDto dto)
    {
        if (await _repository.AnyAsync(x => x.CompanyName == dto.CompanyName))
            throw new BadRequestException("Organizer already exists.");

        var organizer = _mapper.Map<Organizer>(dto);

        await _repository.AddAsync(organizer);
        await _repository.SaveChangesAsync();

        return new ApiResponse(201, organizer, "Organizer created.");
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var data = _mapper.Map<List<GetOrganizerListDto>>(await _repository.GetAllAsync());
        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var organizer = await _repository.GetByIdAsync(id)
            ?? throw new NotFoundException("Organizer not found.");

        return new ApiResponse(200, _mapper.Map<GetOrganizerDetailDto>(organizer), null);
    }

    public async Task<ApiResponse> UpdateAsync(UpdateOrganizerDto dto)
    {
        var organizer = await _repository.GetByIdAsync(dto.Id)
            ?? throw new NotFoundException("Organizer not found.");

        _mapper.Map(dto, organizer);

        _repository.Update(organizer);
        await _repository.SaveChangesAsync();

        return new ApiResponse(200, null, "Updated successfully.");
    }

    public async Task<ApiResponse> DeleteAsync(Guid id)
    {
        var organizer = await _repository.GetByIdAsync(id)
            ?? throw new NotFoundException("Organizer not found.");

        _repository.Delete(organizer);
        await _repository.SaveChangesAsync();

        return new ApiResponse(200, null, "Deleted successfully.");
    }
}