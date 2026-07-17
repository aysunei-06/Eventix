using Eventix.Application.Dtos.TicketType.Request;
using FluentValidation;

namespace Eventix.Application.Validators.TicketType;

public class CreateTicketTypeDtoValidator : AbstractValidator<CreateTicketTypeDto>
{
    public CreateTicketTypeDtoValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.Price)
            .GreaterThan(0);

        RuleFor(x => x.Quantity)
            .GreaterThan(0);

        RuleFor(x => x.EventId)
            .NotEmpty();
    }
}