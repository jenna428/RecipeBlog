import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrl: './recipes.component.scss'
})
export class RecipesComponent {

  formSearch: FormGroup;
  constructor(
    private readonly fb: FormBuilder
  ){
    this.formSearch = this.fb.group({
      search: ['']
    })
  }

  async submit(){

  }

}
