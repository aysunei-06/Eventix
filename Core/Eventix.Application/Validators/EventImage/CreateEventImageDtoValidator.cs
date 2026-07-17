using Eventix.Application.Dtos.EventImage.Request;
using FluentValidation;

namespace Eventix.Application.Validators.EventImage;

public class CreateEventImageValidator : AbstractValidator<CreateEventImageDto>
{
    public CreateEventImageValidator()
    {
        RuleFor(x => x.EventId)
            .NotEmpty();

        RuleFor(x => x.ImageUrl)
            .NotEmpty();
    }
}