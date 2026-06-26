using RecipeBlog.Api.Ingredients;

namespace RecipeBlog.Api.Recipes {
    public class RecipeModel {
        public Guid Id { get; set; }

        public string Name { get; set; }

        public string Description { get; set; }

        public int Portions { get; set; }

        public List<IngredientModel> Ingredients { get; set; }
    }
}
