using AutoMapper;
using Eventix.Application.Dtos.Ticket.Request;
using Eventix.Application.Dtos.Ticket.Response;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Enums;
using Eventix.Domain.Interfaces.Repositories;

namespace Eventix.Application.Services.Internal.Implementations;

public class TicketService : ITicketService
{
    private readonly ITicketRepository _ticketRepository;
    private readonly IMapper _mapper;

    public TicketService(ITicketRepository ticketRepository, IMapper mapper)
    {
        _ticketRepository = ticketRepository;
        _mapper = mapper;
    }

    public async Task<List<GetTicketListDto>> GetAllAsync()
    {
        var tickets = await _ticketRepository.GetAllAsync();

        return _mapper.Map<List<GetTicketListDto>>(tickets);
    }

    public async Task<GetTicketDetailDto> GetByIdAsync(Guid id)
    {
        var ticket = await _ticketRepository.GetByIdAsync(id);

        if (ticket is null)
            throw new Exception("Ticket not found.");

        return _mapper.Map<GetTicketDetailDto>(ticket);
    }

    public async Task UpdateAsync(UpdateTicketDto dto)
    {
        var ticket = await _ticketRepository.GetByIdAsync(dto.Id);

        if (ticket is null)
            throw new Exception("Ticket not found.");

        _mapper.Map(dto, ticket);

        _ticketRepository.Update(ticket);

        await _ticketRepository.SaveChangesAsync();
    }

    public async Task ValidateTicketAsync(Guid id)
    {
        var ticket = await _ticketRepository.GetByIdAsync(id);

        if (ticket is null)
            throw new Exception("Ticket not found.");

        ticket.Status = TicketStatus.Used;

        _ticketRepository.Update(ticket);

        await _ticketRepository.SaveChangesAsync();
    }
}