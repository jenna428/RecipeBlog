import { Component, Input, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { UnitMeasurementType } from '../../enums/unit-measurement-type.enum';
import { RecipeCategory } from '../../enums/recipe-category.enum';

@Component({
  selector: 'app-form-recipe',
  templateUrl: './form-recipe.component.html',
  styleUrl: './form-recipe.component.scss'
})
export class FormRecipeComponent implements OnInit {

  unitMeasurementTypes: UnitMeasurementType [] = Object.values(UnitMeasurementType);

  categories: RecipeCategory [] = Object.values(RecipeCategory);

  constructor(
    private readonly fb: FormBuilder
  ){}

  form: FormGroup;
  button: string;

  @Input() action: string = '';
  
  get ingredientsForm(): FormArray {
    return this.form.get('ingredients') as FormArray;
  }

  get ingredientsGroups() {
    return this.ingredientsForm.controls as FormGroup[];
  }
 
  ngOnInit(): void {
    this.form = this.fb.group({
      title: [''],
      category: [''],
      description: [''],
      portions: [''],
      ingredients: this.fb.array([]),
    });

    this.addIngredient();
  }

  addIngredient() {
    const ingredientForm = this.fb.group({
      name: [''],
      quantity: [''],
      unitMeasurement: [''],
    })

    this.ingredientsForm.push(ingredientForm);
  }

  removeIngredient(index: number) {
    this.ingredientsForm.removeAt(index);
  }

  submit(){


    if(this.action == 'create'){

    }
    
    if(this.action == 'update'){

    }
  }
}
