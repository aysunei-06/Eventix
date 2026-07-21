using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace Shopify.Application.Responses;

public class ApiResponse
{
    public string Message { get; set; }
    public object Data { get; set; }

    [JsonIgnore]
    public int StatusCode { get; set; }


    // Parameterless constructor (required for deserialization)
    public ApiResponse() { }

    // Custom constructor to handle 1, 2, or 3 arguments cleanly
    public ApiResponse(int statusCode, object? data = null, string? message = null)
    {
        StatusCode = statusCode;
        Data = data;
        Message = message;
    }
}