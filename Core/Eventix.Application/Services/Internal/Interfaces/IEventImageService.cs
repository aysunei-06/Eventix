using Eventix.Application.Dtos.EventImage.Request;
using Eventix.Application.Dtos.EventImage.Response;

public interface IEventImageService
{
    Task<List<GetEventImageListDto>> GetAllAsync(Guid eventId);

    Task<GetEventImageDetailDto> GetByIdAsync(Guid id);

    Task CreateAsync(CreateEventImageDto dto);

    Task UpdateAsync(UpdateEventImageDto dto);

    Task DeleteAsync(Guid id);
}