using System.Text;
using Eventix.Application.Dtos.Contact.Request;
using Eventix.Application.Services.Internal.Interfaces;

namespace Eventix.Application.Services.Internal.Implementations;

public class ContactService : IContactService
{
    private readonly IMailService _mailService;

    public ContactService(IMailService mailService)
    {
        _mailService = mailService;
    }

    public async Task SendMessageAsync(SendContactMessageDto dto)
    {
        var body = $@"
            <h2>New Contact Message</h2>

            <p><strong>Name:</strong> {dto.Name}</p>

            <p><strong>Email:</strong> {dto.Email}</p>

            <p><strong>Subject:</strong> {dto.Subject}</p>

            <p><strong>Message:</strong></p>

            <p>{dto.Message}</p>";

        await Task.Run(() =>
            _mailService.SendMail(
                "aysunisk06@gmail.com", // sonradan support@eventix.com edərsən
                dto.Subject,
                body));
    }
}