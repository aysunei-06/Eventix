using Eventix.Application.Dtos.Venue.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Venue;

public class CreateVenueValidator : AbstractValidator<CreateVenueDto>
{
    public CreateVenueValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty();

        RuleFor(x => x.Address)
            .NotEmpty();

        RuleFor(x => x.City)
            .NotEmpty();
    }
}