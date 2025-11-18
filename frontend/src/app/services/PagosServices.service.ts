import { HttpClient, HttpHeaders, HttpClientModule } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environments';
import { Cliente } from '../interfaces/cliente';
import { Observable, Observer } from 'rxjs';
import { Empresa } from '../interfaces/empresa';

const httpOptions = {
  headers: new HttpHeaders({ 
    'Access-Control-Allow-Origin':'*',
    'Content-Type': 'application/json',
    'Access-Control-Allow-Methods': 'POST, GET'
  })
};

@Injectable({
  providedIn: 'root'
})
export class PagosService {
  private myAppUrl: string;

  constructor(private http: HttpClient) { 
    this.myAppUrl = environment.endpoint;  
    console.log(this.myAppUrl);  
  }

  getVentas(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.myAppUrl + 'ventas')
  }

  getEmpresas(): Observable<Empresa[]> {
    return this.http.get<Empresa[]>(this.myAppUrl + 'empresas');
  }

  getEmpresasAPagar(): Observable<Empresa[]> {
    return this.http.get<Empresa[]>(this.myAppUrl +  'empresas/vigentes');
  }

  addPago(cliente: Cliente): Observable<void> {
    return this.http.post<void>((this.myAppUrl + 'api/pagos'), cliente);
  }
}
