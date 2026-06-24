using Microsoft.EntityFrameworkCore;

namespace RecipeBlog.Entities {
    public class AppDbContext : DbContext {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { 
        
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder) {
            base.OnModelCreating(modelBuilder);
            
            modelBuilder.Entity<Ingredient>().HasOne(i => i.Recipe).WithMany(r => r.Ingredients).HasForeignKey(i => i.RecipeId).OnDelete(DeleteBehavior.Cascade);
            // TODO: Adicionar autoIncluded
        }

        public DbSet<Ingredient> Ingredients { get; set; }

        // TODO: Adicinar o DBSet do Recipe
    
    }
}
