import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';

export interface RecipeExample {
  name: string;
  creationDate: string;
  deletionDate: string
}

@Component({
  selector: 'app-trash',
  templateUrl: './trash.component.html',
  styleUrl: './trash.component.scss'
})
export class TrashComponent implements OnInit{

  dataSource: RecipeExample [];
  displayedColumns: string[] = ['name', 'creationDate', 'deletionDate'];

  constructor(
    private readonly fb: FormBuilder
  ){}

  /*paginator*/
  length: number;
  pageSize = 10;
  pageIndex = 0;

  hidePageSize = true;

  pageEvent: PageEvent;

  form: FormGroup;

  ngOnInit(): void {
    this.form = this.fb.group({
      search: ['']
    })

    this.dataSource = [{name: 'bolo de cenoura', creationDate: '11-02-2026', deletionDate: '12-02-2026'}]
  }

  async submit(){

  }

  async accessRecipe(){

  }

  async restoreRecipe(){

  }


  async deleteRecipe(){

  }

  handlePageEvent(e: PageEvent) {
    this.pageEvent = e;
    this.length = e.length;
    this.pageSize = e.pageSize;
    this.pageIndex = e.pageIndex;
  }
}
