using AutoMapper;
using Eventix.Application.Dtos.Ticket.Response;
using Eventix.Application.Exceptions;
using Eventix.Application.Services.Internal.Interfaces;
using Eventix.Domain.Enums;
using Eventix.Domain.Interfaces.Repositories;
using Microsoft.EntityFrameworkCore;
using Shopify.Application.Responses;

namespace Eventix.Application.Services.Internal.Implementations;

public class TicketService : ITicketService
{
    private readonly ITicketRepository _ticketRepository;
    private readonly ITicketTypeRepository _ticketTypeRepository;
    private readonly ISeatRepository _seatRepository;
    private readonly IMapper _mapper;
    private readonly IQRCodeService _qrCodeService;

    public TicketService(
        ITicketRepository ticketRepository,
        ITicketTypeRepository ticketTypeRepository,
        ISeatRepository seatRepository,
        IMapper mapper,
        IQRCodeService qrCodeService)
    {
        _ticketRepository = ticketRepository;
        _ticketTypeRepository = ticketTypeRepository;
        _seatRepository = seatRepository;
        _mapper = mapper;
        _qrCodeService = qrCodeService;
    }

    public async Task<ApiResponse> GetAllAsync()
    {
        var tickets = await _ticketRepository.GetAllAsync(
            include: x => x
                .Include(t => t.TicketType)
                .Include(t => t.Seat));

        var data = _mapper.Map<List<GetTicketListDto>>(tickets);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> GetByIdAsync(Guid id)
    {
        var ticket = await _ticketRepository.GetByIdAsync(
            id,
            include: x => x
                .Include(t => t.TicketType)
                .Include(t => t.Seat));

        if (ticket is null)
            throw new NotFoundException("Ticket not found.");

        var data = _mapper.Map<GetTicketDetailDto>(ticket);

        return new ApiResponse(200, data, null);
    }

    public async Task<ApiResponse> UpdateAsync(UpdateTicketDto dto)
    {
        var ticket = await _ticketRepository.GetByIdAsync(dto.Id);

        if (ticket is null)
            throw new NotFoundException("Ticket not found.");

        bool ticketTypeExists =
            await _ticketTypeRepository.AnyAsync(x => x.Id == dto.TicketTypeId);

        if (!ticketTypeExists)
            throw new NotFoundException("Ticket type not found.");

        bool seatExists =
            await _seatRepository.AnyAsync(x => x.Id == dto.SeatId);

        if (!seatExists)
            throw new NotFoundException("Seat not found.");

        _mapper.Map(dto, ticket);

        _ticketRepository.Update(ticket);

        await _ticketRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Ticket updated successfully.");
    }

    public async Task<ApiResponse> ValidateTicketAsync(Guid id)
    {
        var ticket = await _ticketRepository.
            GetByIdAsync(
            id,
            include: x => x
                .Include(t => t.TicketType)
                .Include(t => t.Seat));

        if (ticket is null)
            throw new NotFoundException("Ticket not found.");

        if (ticket.Status == TicketStatus.Used)
            throw new BadRequestException("Ticket has already been used.");

        if (ticket.Status == TicketStatus.Cancelled)
            throw new BadRequestException("Cancelled ticket cannot be used.");

        ticket.Status = TicketStatus.Used;

        _ticketRepository.Update(ticket);

        await _ticketRepository.SaveChangesAsync();

        return new ApiResponse(200, null, "Ticket validated successfully.");
    }
    public async Task<byte[]> GenerateQrCodeAsync(Guid id)
    {
        var ticket = await _ticketRepository.GetByIdAsync(id);

        if (ticket == null)
            throw new NotFoundException("Ticket not found.");

        return _qrCodeService.GenerateQRCode(ticket.QrCode);
    }
}