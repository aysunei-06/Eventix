using Eventix.Application.Dtos.Contact.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Contact;

public class SendContactMessageDtoValidator : AbstractValidator<SendContactMessageDto>
{
    public SendContactMessageDtoValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MaximumLength(100).WithMessage("Name cannot exceed 100 characters.");

        RuleFor(x => x.Email)
            .NotEmpty().WithMessage("Email is required.")
            .EmailAddress().WithMessage("Please enter a valid email address.");

        RuleFor(x => x.Subject)
            .NotEmpty().WithMessage("Subject is required.")
            .MaximumLength(150).WithMessage("Subject cannot exceed 150 characters.");

        RuleFor(x => x.Message)
            .NotEmpty().WithMessage("Message is required.")
            .MinimumLength(10).WithMessage("Message must be at least 10 characters.")
            .MaximumLength(1000).WithMessage("Message cannot exceed 1000 characters.");
    }
}