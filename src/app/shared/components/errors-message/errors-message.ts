import { Component, input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormUtils } from '../../../utils/form-utils';



@Component({
  selector: 'errors-message',
  imports: [],
  templateUrl: './errors-message.html',
})
export class ErrorsMessage {
  formUtils = FormUtils;
  field = input.required<string>();
  form = input.required<FormGroup>();


}
