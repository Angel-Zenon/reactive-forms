import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';
import { ErrorsMessage } from '../../../shared/components/errors-message/errors-message';

export interface ErrorMessage {
  typeError: string,
  messageError : string, 
}

@Component({
  selector: 'app-basic-page',
  imports: [JsonPipe, ReactiveFormsModule, ErrorsMessage],
  templateUrl: './basic-page.html',
})
export class BasicPage {
  
  private readonly fb = inject(FormBuilder);
  formUtils = FormUtils;

  myForm: FormGroup = this.fb.group( {
    name : ['', [Validators.required, Validators.minLength(3), Validators.pattern("^\\S+$")] ], // * [VALOR_INICIAL, [N validadores_sincronos],[N validadores_asincronos]]
    price : [0, [Validators.required, Validators.min(0)] ],
    inStock : [0, [Validators.required, Validators.min(0)] ],

  } );

  

  

  onSave () {4
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }

    // mandar al backend

    this.myForm.reset({
      price : 0,
      inStock: 0,
      name : ' '
    })
  }
}
