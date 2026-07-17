using Eventix.Application.Dtos.Hall.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Hall;

public class CreateHallValidator : AbstractValidator<CreateHallDto>
{
    public CreateHallValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.Capacity)
            .GreaterThan(0);

        RuleFor(x => x.VenueId)
            .NotEmpty();
    }
}