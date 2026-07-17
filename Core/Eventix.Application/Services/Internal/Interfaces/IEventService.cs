using Eventix.Application.Dtos.Event.Request;
using Eventix.Application.Dtos.Event.Response;

public interface IEventService
{
    Task<List<GetEventListDto>> GetAllAsync();

    Task<GetEventDetailDto> GetByIdAsync(Guid id);

    Task CreateAsync(CreateEventDto dto);

    Task UpdateAsync(UpdateEventDto dto);

    Task DeleteAsync(Guid id);

    Task<List<GetEventListDto>> SearchAsync(string keyword);

    Task<List<GetEventListDto>> GetByCategoryAsync(Guid categoryId);

    Task<List<GetEventListDto>> GetUpcomingEventsAsync();
}