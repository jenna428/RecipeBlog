using RecipeBlog.Api.Ingredients;
using System.ComponentModel.DataAnnotations;

namespace RecipeBlog.Api.Recipes {
    public class RecipeData {
        [Required, MaxLength(50)]
        public string Name { get; set; }

        [Required, MinLength(1000)]
        public string Description { get; set; }

        [Required]
        public int Portions { get; set; }

        public List<IngredientData> Ingredients { get; set; }
    }
}
