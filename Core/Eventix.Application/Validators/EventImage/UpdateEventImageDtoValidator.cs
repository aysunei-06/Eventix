using Eventix.Application.Dtos.EventImage.Request;
using FluentValidation;

namespace Eventix.Application.Validators.EventImage;

public class UpdateEventImageValidator : AbstractValidator<UpdateEventImageDto>
{
    public UpdateEventImageValidator()
    {
        RuleFor(x => x.Id)
            .NotEmpty();

        RuleFor(x => x.EventId)
            .NotEmpty();

        RuleFor(x => x.ImageUrl)
            .NotEmpty();
    }
}