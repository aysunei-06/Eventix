using Eventix.Application.Dtos.Seat.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Seat;

public class CreateSeatValidator : AbstractValidator<CreateSeatDto>
{
    public CreateSeatValidator()
    {
        RuleFor(x => x.Row)
            .NotEmpty()
            .MaximumLength(10);

        RuleFor(x => x.Number)
            .GreaterThan(0);

        RuleFor(x => x.HallId)
            .NotEmpty();
    }
}