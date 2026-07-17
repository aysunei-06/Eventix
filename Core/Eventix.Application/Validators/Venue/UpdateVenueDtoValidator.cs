using Eventix.Application.Dtos.Venue.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Venue;

public class UpdateVenueValidator : AbstractValidator<UpdateVenueDto>
{
    public UpdateVenueValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

        RuleFor(x => x.Name)
            .NotEmpty();

        RuleFor(x => x.Address)
            .NotEmpty();

        RuleFor(x => x.City)
            .NotEmpty();
    }
}