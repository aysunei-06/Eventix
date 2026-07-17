using Eventix.Application.Dtos.Organizer.Request;
using Eventix.Application.Dtos.Organizer.Response;

public interface IOrganizerService
    : IGenericService<
        CreateOrganizerDto,
        UpdateOrganizerDto,
        GetOrganizerListDto,
        GetOrganizerDetailDto>
{
}