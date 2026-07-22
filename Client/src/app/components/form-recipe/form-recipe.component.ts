import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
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

  ngOnInit(): void {
    this.form = this.fb.group({
      title: [''],
      category: [''],
      description: [''],
      portions: [''],
      ingName: [''],
      quantity: [''],
      unitMeasurement: [''],

    });
  }

  submit(){
    if(this.action == 'create'){

    }
    
    if(this.action == 'update'){

    }
  }

  addIngredient(){

  }
}
