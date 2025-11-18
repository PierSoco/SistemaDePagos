import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PagosService } from '../services/PagosServices.service';
import { Cliente } from '../interfaces/cliente';
import { Empresa } from '../interfaces/empresa';

@Component({
  selector: 'app-ventas',
  templateUrl: './ventas.component.html',
  styleUrls: ['./ventas.component.css']
})
export class VentasComponent {

  listVentas : Cliente[] = []
  empresas : Empresa[] = []
      
  constructor(private router: Router, private _pagosService: PagosService){
    
  }
  
  ngOnInit(): void {
    this.obtenerVentas()
    this.obtenerEmpresas()
  }

  obtenerEmpresas() {
    this._pagosService.getEmpresas().subscribe(data => {
      this.empresas = data
    })
  }

  obtenerVentas() {
    this._pagosService.getVentas().subscribe(data => {
      this.listVentas = data
    })
  }
  
  volver(){
    this.router.navigate([''])
  }
}
