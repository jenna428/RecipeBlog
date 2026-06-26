using RecipeBlog.Api.Recipes;
using RecipeBlog.Entities;

namespace RecipeBlog.Repositories {
    public class RecipeRepository {
        private readonly AppDbContext dbContext;

        public RecipeRepository(
            AppDbContext dbContext
        ) {
            this.dbContext = dbContext;
        }

        public async Task CreateAsync(RecipeData data) {
            var ingredients = data.Ingredients.ConvertAll(i => new Ingredient {
                Id = Guid.NewGuid(),
                Name = i.Name,
                Quantity = i.Quantity,
                UnitMeasurementType = i.UnitMeasurementType
            });

            var recipe = new Recipe {
                Id = Guid.NewGuid(),
                Name = data.Name,
                Description = data.Description,
                Portions = data.Portions,
                Ingredients = ingredients,
            };
            
            await dbContext.AddAsync(recipe);
            await dbContext.SaveChangesAsync();
        }
    }
    }
}
