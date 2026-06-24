using RecipeBlog.Enums;
using System.ComponentModel.DataAnnotations;

namespace RecipeBlog.Entities {
    public class Ingredient {
        [Key]
        public Guid Id { get; set; }
        
        [Required, MaxLength(30)]
        public string Name { get; set; }

        [Required]
        public float Quantity { get; set; }

        [Required]
        public UnitMeasurementType UnitMeasurementType { get; set; }

        public Guid RecipeId { get; set; }

        public Recipe Recipe { get; set; }
    }
}
