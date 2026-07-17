using Eventix.Application.Dtos.Review.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Review;

public class CreateReviewValidator : AbstractValidator<CreateReviewDto>
{
    public CreateReviewValidator()
    {
        RuleFor(x => x.Rating)
            .InclusiveBetween(1, 5);

        RuleFor(x => x.Comment)
            .NotEmpty()
            .MaximumLength(500);

        RuleFor(x => x.EventId)
            .NotEmpty();
    }
}