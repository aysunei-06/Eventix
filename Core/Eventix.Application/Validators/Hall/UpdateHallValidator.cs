using Eventix.Application.Dtos.Hall.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Hall;

public class UpdateHallValidator : AbstractValidator<UpdateHallDto>
{
    public UpdateHallValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

        RuleFor(x => x.Name)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.Capacity)
            .GreaterThan(0);

        RuleFor(x => x.VenueId)
            .NotEmpty();
    }
}