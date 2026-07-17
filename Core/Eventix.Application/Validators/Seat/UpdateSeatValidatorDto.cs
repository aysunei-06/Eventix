using Eventix.Application.Dtos.Seat.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Seat;

public class UpdateSeatValidator : AbstractValidator<UpdateSeatDto>
{
    public UpdateSeatValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

        RuleFor(x => x.Row)
            .NotEmpty()
            .MaximumLength(10);

        RuleFor(x => x.Number)
            .GreaterThan(0);

        RuleFor(x => x.HallId)
            .NotEmpty();
    }
}