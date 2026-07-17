using Eventix.Application.Dtos.Ticket.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Ticket;

public class UpdateTicketDtoValidator : AbstractValidator<UpdateTicketDto>
{
    public UpdateTicketDtoValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty()
            .WithMessage("Ticket Id is required.");

        RuleFor(x => x.Status)
            .IsInEnum()
            .WithMessage("Invalid ticket status.");
    }
}