import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { RecipesComponent as RecipesComponent } from './components/recipes/recipes.component';
import { TrashComponent } from './components/trash/trash.component';
import { CreateRecipeComponent } from './components/create-recipe/create-recipe.component';
import { UpdateRecipeComponent } from './components/update-recipe/update-recipe.component';
import { RecipePageComponent } from './components/recipe-page/recipe-page.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: '/home',
        pathMatch: 'full'
    },
    {
        path: 'private',
        children: [
            {
                path: 'recipes',
                children: [
                    {
                        path: 'create',
                        component: CreateRecipeComponent
                    },
                    {
                        path: 'update',
                        component: UpdateRecipeComponent
                    },
                    {
                        path: 'trash',
                        component: TrashComponent
                    }
                ]
            }
        ]
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'recipes',
        component: RecipesComponent
    },
    {
        path: 'recipe',
        component: RecipePageComponent
    }
];
