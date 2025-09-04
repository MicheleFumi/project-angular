import { Component } from '@angular/core';

@Component({
  selector: 'app-prova',
  standalone: false,
  templateUrl: './prova.component.html',
  styleUrl: './prova.component.css',
})
export class ProvaComponent {
  title = 'pagina-di-prova';
  daVedere = true;
  constructor() {}
  persone = [
    {
      nome: 'Luca',
      cognome: 'Rossi',
      isOnline: false,
      colore: 'green',
    },
    {
      nome: 'Mario',
      cognome: 'Verdi',
      isOnline: true,
      colore: 'red',
    },
    {
      nome: 'Anna',
      cognome: 'Blue',
      isOnline: false,
      colore: 'grey',
    },
    {
      nome: 'Lucia',
      cognome: 'Grassi',
      isOnline: true,
      colore: 'blue',
    },
  ];

  numero: number = 0;
  stringa: string = 'pluto';
  cerchioOn: string = 'green';
  cerchioOff: string = 'red';
}
