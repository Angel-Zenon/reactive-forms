import { FormArray, FormGroup, ValidationErrors } from "@angular/forms";
import { ErrorMessage } from "../reactive/pages/basic-page/basic-page";


export class FormUtils {

    static isValidField (form : FormGroup,  fieldName :  string) : boolean | null {
        return (
            !! form.controls[fieldName].errors &&
            form.controls[fieldName].touched
        )
    }

    private static mapErrors( errors : ValidationErrors ) : ErrorMessage[] {
        const errorKeys : ErrorMessage[] = [];
        for( const key of Object.keys(errors) ) {
            switch (key) {
                case 'required' : errorKeys.push({
                    typeError : key,
                    messageError : 'ES NECESARIO ESTE CAMPO'
                    });
                    break;

                case 'minlength' : errorKeys.push({
                    typeError : key,
                    messageError : `Minimo ${errors[key]['requiredLength']}`
                    });
                    break;
                case 'pattern' : errorKeys.push({
                    typeError : key,
                    messageError : 'No se admiten espacios en este campo'
                    });
                    break;
                case 'min':  errorKeys.push({
                    typeError : key,
                    messageError : `El valor debe ser mayor a ${ errors[key]['min'] } `
                    });
            }
        }
        return errorKeys;
    }

    static getFieldError(form : FormGroup, fieldName: string ) : ErrorMessage[] | null {
        const errors = form.controls[fieldName].errors ?? {};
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

}