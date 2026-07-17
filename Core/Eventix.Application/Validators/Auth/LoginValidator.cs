using Eventix.Application.Dtos.Auth.Request;
using FluentValidation;

namespace Eventix.Application.Validators.Auth;

public class LoginValidator : AbstractValidator<LoginDto>
{
    public LoginValidator()
    {
        RuleFor(x => x.EmailOrUserName)
            .NotEmpty();

        RuleFor(x => x.Password)
            .NotEmpty();
    }
}