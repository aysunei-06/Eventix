using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Mail;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Services.Internal.Implementations
{
    public class MailService(IConfiguration configuration) : IMailService
    {
        public void SendMail(string to, string subject, string body)
        {
            string? email = configuration["Mail:Email"];
            string? password = configuration["Mail: Password"];

            MailMessage mailMessage = new MailMessage();
            mailMessage.From=new MailAddress(email);
            mailMessage.To.Add(to);
            mailMessage.Subject = subject;
            mailMessage.IsBodyHtml = false;
            mailMessage.Body = body;

            SmtpClient smtpClient = new SmtpClient();
            smtpClient.Host = "smtp.gmail.com";
            smtpClient.Port = 587;
            smtpClient.EnableSsl = true;
            smtpClient.UseDefaultCredentials = false;
            smtpClient.Credentials = new NetworkCredential(email, password);

            try
            {
                smtpClient.Send(mailMessage);

            }
            catch (Exception ex)
            {
                Console.WriteLine("Email Errore:" + ex.Message);
            }
        }
    }
}
