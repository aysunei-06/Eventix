using Eventix.Application.Dtos.Organizer.Request;
using Eventix.Application.Dtos.Organizer.Response;
using Eventix.Application.Services.Internal.Interfaces;

public interface IOrganizerService
    : IGenericService<
        CreateOrganizerDto,
        UpdateOrganizerDto,
        GetOrganizerListDto,
        GetOrganizerDetailDto>
{
}