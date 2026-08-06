using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Eventix.Application.Settings
{
    public class GeminiSettings
    {
        public string ApiKey { get; set; } = null!;
        public string Model { get; set; } = "gpt-4.1-mini";
    }
}
