using RecipeBlog.Enums;

namespace RecipeBlog.Api.Ingredients {
    public class IngredientModel {
        public Guid Id { get; set; }

        public string Name { get; set; }

        public float Quantity { get; set; }

        public UnitMeasurementType UnitMeasurementType { get; set; }

    }
}
