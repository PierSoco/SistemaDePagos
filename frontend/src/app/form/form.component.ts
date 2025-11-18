import { Component } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Cliente } from '../interfaces/cliente';
import { PagosService } from '../services/PagosServices.service';
import { Empresa } from '../interfaces/empresa';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent {

  nombre: FormControl = new FormControl('', Validators.required);
  apellido: FormControl = new FormControl('', Validators.required);
  empresa: FormControl = new FormControl('', Validators.required);
  importe: FormControl = new FormControl(null, Validators.required);
  pago: FormControl = new FormControl('', Validators.required);
  fechaHoy: string = '';

  
  empresas: Empresa[] = [];

  public form: FormGroup;

  constructor(private fb: FormBuilder, private _pagosService: PagosService, private router: Router){
    const fecha = new Date();
    this.fechaHoy = this.formatoYYYYMMDD(fecha);

    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(3)]],
      apellido: ['', [Validators.required, Validators.maxLength(20), Validators.minLength(3)]],
      empresa: ['', Validators.required],
      importe: [null, [Validators.required, Validators.minLength(1)]],
      pago: ['', Validators.required]
    })
  }
  
  ngOnInit(): void{
    this.obtenerEmpresas()
  }

  ///Formateo de fechas en formato Anio-Mes-Dia para que no me tome error en mysql
  formatoYYYYMMDD(fecha: Date): string {
    const anio = fecha.getFullYear();
    const mes = (fecha.getMonth() + 1).toString().padStart(2, '0');
    const dia = fecha.getDate().toString().padStart(2, '0');
    return `${anio}-${mes}-${dia}`;
  }


  obtenerEmpresas() {
    this._pagosService.getEmpresasAPagar().subscribe(data => {
      this.empresas = data
    })
  }

  send() {

    if(this.form.invalid) {
      return;
    }

    const cliente: Cliente = {
      idEmpresa: Number(this.form.value.empresa),
      nombreCliente: this.form.value.nombre,
      apellidoCliente: this.form.value.apellido,
      importe: this.form.value.importe,
      metodoDePago: this.form.value.pago,
      fechaDePago: this.fechaHoy,
    }

    console.log(cliente)

    this._pagosService.addPago(cliente).subscribe(() => {
      console.log('Persona agregada con exito!');
    })

    this.router.navigate(['pagos']);

  }

}
