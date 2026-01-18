using Microsoft.AspNetCore.Mvc;
using Backend.Models;
namespace Backend.Controllers
{
    [ApiController]
    [Route("api/pricing")]
    public class PricingController : ControllerBase
    {
        private const string API_KEY = "my-secret-key";

        private bool IsAuthorized()
        {
            return Request.Headers.TryGetValue("X-API-KEY", out var key)
                   && key == API_KEY;
        }

        [HttpGet]
        public ActionResult<List<PricingPlan>> GetPlans()
        {
            if (!IsAuthorized())
                return Unauthorized();

            var plans = new List<PricingPlan>();

            using var conn = backend.DAL.Database.GetConnection();
            using var cmd = conn.CreateCommand();
            cmd.CommandText = @"SELECT Id, Name, Price, Featured, Features FROM PricingPlans";

            using var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                plans.Add(new PricingPlan
                {
                    Id = reader.GetInt32(0),
                    Name = reader.GetString(1),
                    Price = reader.GetInt32(2),
                    Featured = reader.GetInt32(3) == 1,
                    Features = reader.GetString(4)
                });
            }

            return Ok(plans);
        }
    }
}
