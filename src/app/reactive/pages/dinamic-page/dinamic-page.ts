import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormArray, FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';
@Component({
  selector: 'app-dinamic-page',
  imports: [JsonPipe, ReactiveFormsModule],
  templateUrl: './dinamic-page.html',
})
export class DinamicPage {
  formUtils = FormUtils;
  private fb = inject(FormBuilder);
  myForm : FormGroup = this.fb.group({
    name : ['', [Validators.required, Validators.minLength(3), Validators.pattern("^\\S+$") ], ],
    favoriteGames : this.fb.array([
      ['GTA VI', [Validators.required, ], ],
      ['TheForest',[ Validators.required, ], ],
    ], Validators.minLength(3)) // validaciones para el arreglo
  })

  newFavoriteGame = new FormControl('', Validators.required)

  getFavoriteGames() {
    return this.myForm.get('favoriteGames') as FormArray;
  }

  addToFavorites() {
    if (this.newFavoriteGame.invalid) return;

    const newValue = this.newFavoriteGame.value;

    this.getFavoriteGames().push(new FormControl(newValue, Validators.required));
    this.resetField();
  }

  deleteItem(index : number) {
    this.getFavoriteGames().removeAt(index);
  }

  resetField() {
    this.newFavoriteGame.reset('')
  }

  submit() {
    this.myForm.markAllAsTouched();
  }
}
