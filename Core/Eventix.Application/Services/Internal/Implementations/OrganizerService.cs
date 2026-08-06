using Eventix.Application.Exceptions;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.AspNetCore.Hosting;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class OrganizerService : IOrganizerService
{
    private readonly IOrganizerRepository _repository;
    private readonly IMapper _mapper;
    private readonly IWebHostEnvironment _environment;

    public OrganizerService(
        IOrganizerRepository repository,
        IMapper mapper,
        IWebHostEnvironment environment)
    {
        _repository = repository;
        _mapper = mapper;
        _environment = environment;
    }

    public async Task<ApiResponse> CreateAsync(CreateOrganizerDto dto)
    {
        if (await _repository.AnyAsync(x => x.CompanyName == dto.CompanyName))
            throw new BadRequestException("Organizer already exists.");

        var organizer = _mapper.Map<Organizer>(dto);

        if (dto.Logo is not null)
        {
            string webRoot = _environment.WebRootPath;

            if (string.IsNullOrWhiteSpace(webRoot))
                webRoot = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");

            string uploadsFolder = Path.Combine(
                webRoot,
                "uploads",
                "organizers");

            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            string fileName =
                $"{Guid.NewGuid()}{Path.GetExtension(dto.Logo.FileName)}";

            string filePath = Path.Combine(uploadsFolder, fileName);

            using var stream = new FileStream(filePath, FileMode.Create);

            await dto.Logo.CopyToAsync(stream);

            organizer.LogoUrl = $"/uploads/organizers/{fileName}";
        }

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
        if (dto.Logo is not null)
        {
            string webRoot = _environment.WebRootPath;

            if (string.IsNullOrWhiteSpace(webRoot))
                webRoot = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");

            string uploadsFolder = Path.Combine(
                webRoot,
                "uploads",
                "organizers");

            if (!Directory.Exists(uploadsFolder))
                Directory.CreateDirectory(uploadsFolder);

            string fileName =
                $"{Guid.NewGuid()}{Path.GetExtension(dto.Logo.FileName)}";

            string filePath = Path.Combine(uploadsFolder, fileName);

            using var stream = new FileStream(filePath, FileMode.Create);

            await dto.Logo.CopyToAsync(stream);

            organizer.LogoUrl = $"/uploads/organizers/{fileName}";
        }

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