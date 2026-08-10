using System.Text.Json.Serialization;

namespace ConvocationGown.Api.DTOs
{
    public class UpdateOrderStatusDto
    {
        [JsonPropertyName("orderStatus")]
        public string OrderStatus { get; set; } = string.Empty;

        [JsonPropertyName("status")]
        public string Status
        {
            set
            {
                if (!string.IsNullOrWhiteSpace(value) && string.IsNullOrWhiteSpace(OrderStatus))
                {
                    OrderStatus = value;
                }
            }
        }
    }
}
