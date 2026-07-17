using Eventix.Application.Dtos.Seat.Request;
using Eventix.Application.Dtos.Seat.Response;
using Eventix.Application.Services.Internal.Interfaces;

public interface ISeatService
    : IGenericService<
        CreateSeatDto,
        UpdateSeatDto,
        GetSeatListDto,
        GetSeatListDto>
{
}