using Eventix.Application.Dtos.Organizer.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Organizer;

public class UpdateOrganizerValidator : AbstractValidator<UpdateOrganizerDto>
{
    public UpdateOrganizerValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

        RuleFor(x => x.CompanyName)
            .NotEmpty()
            .MaximumLength(100);

        RuleFor(x => x.Description)
            .NotEmpty()
            .MaximumLength(500);
    }
}