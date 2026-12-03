import { AbstractControl, FormArray, FormGroup, ValidationErrors } from "@angular/forms";
import { ErrorMessage } from "../reactive/pages/basic-page/basic-page";
import { ValidatorPatterns } from "./validator-patterns";


export class FormUtils {

    static isValidField (form : FormGroup,  fieldName :  string | undefined) : boolean | null {
        if (!fieldName) return null;
        return (
            !! form.controls[fieldName].errors &&
            form.controls[fieldName].touched
        )
    }

    private static mapErrors( errors : ValidationErrors ) : ErrorMessage[] {
        // FUNCION que recibe errores de cualquier tipo de form, como campos o a nivel de formGroup para validaciones incluidas en VALIDATORS del formgroup
        const errorKeys : ErrorMessage[] = [];

        let messageE = 'Error desconocido';
        for( const key of Object.keys(errors) ) {
            switch (key) {
                case 'required' : messageE ='ES NECESARIO ESTE CAMPO'
                    break;
                case 'email': messageE = 'Correo Invalido'
                    break;
                case 'minlength' : messageE = `Minimo ${errors[key]['requiredLength']}`
                    break;
                case 'pattern' :
                    if (errors['pattern'].requiredPattern === ValidatorPatterns.lastnamePattern ) messageE = 'Debes especificar apellido paterno y materno';
                    else if(errors['pattern'].requiredPattern === ValidatorPatterns.emailPattern) messageE = 'No coincide con un correo electronco valido'
                    break;
                case 'min':  messageE = `El valor debe ser mayor a ${ errors[key]['min'] } `
                    break;
                case 'passwordsNotEqual' : messageE = 'Las contraseñas no coinciden'
                    break;
                default : messageE = 'Error desconocido';messageE = 'Error desconocido'
                    break;
            }
            errorKeys.push({
                    typeError : key,
                    messageError : messageE
                    });
        }
        return errorKeys;
    }

    static getFieldError(form : FormGroup, fieldName?: string ) : ErrorMessage[] | null {
        let errors :  ValidationErrors;
        if(fieldName)  errors = form.controls[fieldName].errors ?? {};
        else errors = this.getFormError(form);
        return this.mapErrors(errors);
    }

    static getItemsErrors(formArray : FormArray, index : number) {
        const errrors = formArray.controls[index].errors ?? {};
        return this.mapErrors(errrors);
    }
    
    static isValidFieldInArrary(formArray : FormArray , index : number) {
        return (
            formArray.controls[index].errors && formArray.controls[index].touched // si tiene errores y ha sido tocado
        )
    }

    static isFieldOneEqualFieldTwo(field1: string, field2: string ) {
        return ( formGroup : AbstractControl) => {
        const field1Value = formGroup.get(field1)?.value;
        const field2Value = formGroup.get(field2)?.value;

        return field1Value === field2Value ? null : { passwordsNotEqual : true };
        }
    }

    static getFormError(form : FormGroup) : ValidationErrors {
        const errors = form.errors ?? {};
        return errors;
        //   {
        //     "passwordsNotEqual": true
        // }
    }

}