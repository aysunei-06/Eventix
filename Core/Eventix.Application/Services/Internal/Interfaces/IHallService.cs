using Eventix.Application.Dtos.Hall.Request;
using Eventix.Application.Dtos.Hall.Response;
using Eventix.Application.Services.Internal.Interfaces;

public interface IHallService
    : IGenericService<
        CreateHallDto,
        UpdateHallDto,
        GetHallListDto,
        GetHallListDto>
{
}