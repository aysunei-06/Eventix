using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Eventix.Application.Services.Internal.Interfaces;
using QRCoder;
using System.Threading.Tasks;

namespace Eventix.Application.Services.Internal.Implementations
{

    public class QRCodeService : IQRCodeService
    {
        public byte[] GenerateQRCode(string text)
        {
            using var qrGenerator = new QRCodeGenerator();

            var qrData = qrGenerator.CreateQrCode(text, QRCodeGenerator.ECCLevel.Q);

            var pngQr = new PngByteQRCode(qrData);

            return pngQr.GetGraphic(20);
        }
    }
}
