using RecipeBlog.Repositories;

namespace RecipeBlog.Services {
    public static class StartupService {
        public static IServiceCollection AddAppServices(this IServiceCollection services) {

            services.AddScoped<RecipeRepository>();
            
            return services;
        }
    }
}
