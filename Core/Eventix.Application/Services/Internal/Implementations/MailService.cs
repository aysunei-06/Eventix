using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.Extensions.Configuration;
using System.Net;
using System.Net.Mail;

namespace Eventix.Application.Services.Internal.Implementations
{
    public class MailService : IMailService
    {
        private readonly IConfiguration _configuration;

        public MailService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public void SendMail(string to, string subject, string body)
        {
            string? email = _configuration["Mail:Email"];
            string? password = _configuration["Mail:Password"];

            if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
            {
                throw new Exception("Mail settings are missing in appsettings.json");
            }

            using MailMessage mailMessage = new MailMessage();

            mailMessage.From = new MailAddress(email);
            mailMessage.To.Add(to);
            mailMessage.Subject = subject;
            mailMessage.Body = body;
            mailMessage.IsBodyHtml = true;

            using SmtpClient smtpClient = new SmtpClient("smtp.gmail.com", 587);

            smtpClient.EnableSsl = true;
            smtpClient.UseDefaultCredentials = false;
            smtpClient.Credentials = new NetworkCredential(email, password);

            try
            {
                smtpClient.Send(mailMessage);
            }
            catch (Exception ex)
            {
                throw new Exception($"Email sending failed: {ex.Message}");
            }
        }
        public void SendMailWithAttachment(
            string to,
            string subject,
            string body,
            byte[] file,
            string fileName)
        {
            string? email = _configuration["Mail:Email"];
            string? password = _configuration["Mail:Password"];

            if (string.IsNullOrEmpty(email) || string.IsNullOrEmpty(password))
                throw new Exception("Mail settings are missing.");

            using MailMessage mailMessage = new();

            mailMessage.From = new MailAddress(email);
            mailMessage.To.Add(to);
            mailMessage.Subject = subject;
            mailMessage.Body = body;
            mailMessage.IsBodyHtml = true;

            using var stream = new MemoryStream(file);

            mailMessage.Attachments.Add(
                new Attachment(stream, fileName, "application/pdf"));

            using SmtpClient smtpClient = new("smtp.gmail.com", 587);

            smtpClient.EnableSsl = true;
            smtpClient.UseDefaultCredentials = false;
            smtpClient.Credentials = new NetworkCredential(email, password);

            smtpClient.Send(mailMessage);
        }
    }
}