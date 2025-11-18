import { Component } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { PagosService } from '../services/PagosServices.service';

@Component({
  selector: 'app-add-edit-empresas',
  templateUrl: './add-edit-empresas.component.html',
  styleUrls: ['./add-edit-empresas.component.css']
})
export class AddEditEmpresasComponent {



  constructor(private fb: FormBuilder, private _pagosService: PagosService){
    
    



  }

}
