using Eventix.Application.Services.Internal.Interfaces;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Services.Internal.Implementations
{
    public class MailService(IConfiguration configuration) : IMailService
    {
        public void SendMail(string to, string subject, string body)
        {
            throw new NotImplementedException();
        }
    }
}
