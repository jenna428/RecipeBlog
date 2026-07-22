import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { provideRouter, RouterOutlet } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { routes } from './app.routes';
import { LayoutComponent } from './components/layout/layout.component';
import { TopBarComponent } from './components/top-bar/top-bar.component';
import { HomeComponent } from './components/home/home.component';
import { MatIconModule } from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';
import { RecipesComponent } from './components/recipes/recipes.component';
import { RecipeGridComponent } from './components/recipe-grid/recipe-grid.component';
import {MatCardModule} from '@angular/material/card';
import {MatGridListModule} from '@angular/material/grid-list';
import { TrashComponent } from './components/trash/trash.component';
import { CreateRecipeComponent } from './components/create-recipe/create-recipe.component';
import { FormRecipeComponent } from './components/form-recipe/form-recipe.component';
import {MatFormFieldModule} from '@angular/material/form-field';
import { MatNativeDateModule } from '@angular/material/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { RecipeCategoryPipe } from './pipes/recipe-category.pipe';
import { UpdateRecipeComponent } from './components/update-recipe/update-recipe.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { RecipePageComponent } from './components/recipe-page/recipe-page.component';

@NgModule({
  declarations: [
    AppComponent,
    LayoutComponent,
    TopBarComponent,
    HomeComponent,
    RecipesComponent,
    RecipeGridComponent,
    TrashComponent,
    CreateRecipeComponent,
    FormRecipeComponent,
    RecipeCategoryPipe,
    UpdateRecipeComponent,
    RecipePageComponent,
  ],
  imports: [
    BrowserModule,
    RouterOutlet,
    MatIconModule,
    MatButtonModule,
    MatDividerModule,
    MatCardModule,
    MatGridListModule,
    MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
    MatInputModule,
    MatSelectModule,
    MatPaginatorModule,
    MatTableModule
  ],
  providers: [
    provideRouter(routes),
    provideAnimationsAsync()
    ],
  bootstrap: [AppComponent]
})
export class AppModule {}
