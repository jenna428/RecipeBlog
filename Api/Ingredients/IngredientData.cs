using RecipeBlog.Enums;
using System.ComponentModel.DataAnnotations;

namespace RecipeBlog.Api.Ingredients {
    public class IngredientData {

        [Required, MaxLength(30)]
        public string Name { get; set; }

        [Required]
        public float Quantity { get; set; }

        [Required]
        public UnitMeasurementType UnitMeasurementType { get; set; }
    }
}
