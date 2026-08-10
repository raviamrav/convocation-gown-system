using Microsoft.AspNetCore.Mvc;
using ConvocationGown.Core.Entities;
using ConvocationGown.Infrastructure.Data;
using ConvocationGown.Api.DTOs;
using ConvocationGown.Api.Services;
using Microsoft.AspNetCore.Authorization;

namespace ConvocationGown.Api.Controllers
{
    [ApiController]
    // [Route("api/[controller]")]
    [Route("api/order")]
    public class OrderController : ControllerBase
    {
        //private readonly AppDbContext _context;

        //public OrderController(AppDbContext context)
        //{
        //    _context = context;
        //}

        private readonly OrderService _orderService;
        public OrderController(OrderService orderService) {
            _orderService = orderService;
        }

        [HttpPost]
        public IActionResult CreateOrder(CreateOrderDto dto)
        {
            var order = _orderService.CreateOrder(dto);

            return Created($"api/orders/{order.Id}", new
            {
                OrderId = order.Id
            });
        }

        [Authorize(Roles = "Admin")]
        [HttpGet]
        public IActionResult GetOrders()
        {
            var orders = _orderService.GetOrders();
            return Ok(orders);
        }

        [Authorize(Roles = "Admin")]
        [HttpGet ("{id}")]
        public IActionResult GetOrderById(int id)
        {
            var order = _orderService.GetOrderById(id);
            if (order == null)
                return NotFound();

            return Ok(order);

        }

        [Authorize(Roles = "Admin")]
        [HttpPut("{id}/status")]
        public IActionResult UpdateOrderStatus(int id, [FromBody] UpdateOrderStatusDto dto)
        {
            if (dto == null || string.IsNullOrWhiteSpace(dto.OrderStatus))
            {
                return BadRequest(new { message = "OrderStatus is required." });
            }

            try
            {
                var success = _orderService.UpdateOrderStatus(id, dto.OrderStatus);
                if (!success)
                    return NotFound(new { message = $"Order with ID {id} not found." });

                return Ok(new { message = "Order status updated successfully.", orderId = id, status = dto.OrderStatus });
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        /*
        [HttpPost]
        public IActionResult CreateOrder(CreateOrderDto dto)
        {
            // Create Customer
            var customer = new Customer
            {
                Name = dto.CustomerName,
                PrimaryEmail = dto.Email,
                PrimaryPhoneNumber = dto.Phone,
            };
            _context.Customers.Add(customer);
            _context.SaveChanges(); // CustomerId is generated here

            // create Order - Map Dto to Order entity
            var order = new Order
            {
                CustomerId = customer.Id, // FK to the newly created customer
                OrderDate = DateTime.UtcNow,
                DeliveryDate = dto.DeliveryDate,
                OrderStatus = "Enquiry", // Default
                OrderItems = dto.Items.Select(i => new OrderItem
                {
                    GownId = i.GownId,
                    Quantity = i.Quantity,
                }).ToList()
            };
            _context.Orders.Add(order);  // Add to DbContext
            _context.SaveChanges();      // Save to database

            //return Ok(Order);            // Return created order
            return Ok(new
            {
                OrderId = order.Id,
                CustomerId = customer.Id,
                CustomerName = dto.CustomerName,
                Item = order.OrderItems.Select(oi => new
                {
                    ItemOrderId = oi.Id,
                    GownId = oi.GownId,
                    Quantity = oi.Quantity,
                })
            });
        }
        */

    }
}
