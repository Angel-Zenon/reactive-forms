import { JsonPipe } from '@angular/common';
import {  Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';
import { ErrorsMessage } from '../../../shared/components/errors-message/errors-message';
import { ValidatorPatterns } from '../../../utils/validator-patterns';

@Component({
  selector: 'app-register-page',
  imports: [JsonPipe, ReactiveFormsModule, ErrorsMessage],
  templateUrl: './register-page.html'
})
export class RegisterPage {
  formUtils = FormUtils;
  private _fb = inject(FormBuilder);
  myForm = this._fb.group({
    name :['', [Validators.required], ],
    lastname: ['', [Validators.required, Validators.pattern(ValidatorPatterns.lastnamePattern)],],
    mail : ['', [Validators.pattern(ValidatorPatterns.emailPattern), Validators.required], ],
    username : ['', [Validators.required, Validators.pattern(ValidatorPatterns.notOnlySpacesPatterns)], []],
    password :['', [Validators.required, Validators.minLength(6)],],
    confirmPassword: ['', [Validators.required,]]
  }, {
    validators: [
      FormUtils.isFieldOneEqualFieldTwo('password', 'confirmPassword')
    ]
  });


  onSubmit(){
    this.myForm.markAllAsTouched();
    console.log(this.myForm.value)
  }

  
}
