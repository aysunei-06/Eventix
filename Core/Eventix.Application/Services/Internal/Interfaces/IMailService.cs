using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Services.Internal.Interfaces
{
    public interface IMailService
    {
        void SendMail(string to, string subject, string body);
    }
}
