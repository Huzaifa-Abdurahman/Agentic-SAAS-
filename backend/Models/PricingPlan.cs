namespace Backend.Models
{
    public class PricingPlan
    {
        public int Id { get; set; }
        public string? Name { get; set; }
        public int Price { get; set; }
        public bool Featured { get; set; }
        public string? Features { get; set; }
    }
}
