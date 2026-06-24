using System.ComponentModel.DataAnnotations;

namespace RecipeBlog.Entities {
    public class Recipe {

        [Key]
        public Guid Id { get; set; }

        [Required, MaxLength(50)]
        public string Name { get; set; }

        [Required, MinLength(1000)]
        public string Description { get; set; }

        [Required]
        public int Portions { get; set; }

        public List<Ingredient> Ingredients { get; set; }
    }
}
