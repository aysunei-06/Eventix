using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace Shopify.Application.Responses
{
    public class ApiResponse()
    {
        public string Message { get; set; }
        public object Data { get; set; }
        [JsonIgnore]
        public int StatusCode { get; set; }
        public PaginationResponse? Pagination { get; set; }

    }
    public class PaginationResponse
    {
        public int CurrentPage { get; set; }
        public int TotalCount { get; set; }
        public int TotalPages { get; set; }
        public int PageSize { get; set; }


    }
}
