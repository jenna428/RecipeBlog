import { Pipe, PipeTransform } from '@angular/core';
import { RecipeCategory } from '../enums/recipe-category.enum';

@Pipe({
  name: 'recipeCategory'
})
export class RecipeCategoryPipe implements PipeTransform {

  transform(category: RecipeCategory): string {
    switch(category){
      case RecipeCategory.Sweet:
        return 'Doce';
      case RecipeCategory.BitterSweet:
        return 'Agridoce';
      case RecipeCategory.Savory:
        return 'Salgado';
      case RecipeCategory.Drink:
        return 'Bebida';
      default:
        return '';
    }
  }

}
