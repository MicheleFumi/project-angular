import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProvaServiceService {
  constructor() {}

  private persone = [
    {
      nome: 'Donald',
      cognome: 'Trump',
      isOnline: false,
      colore: 'green',
    },
    {
      nome: 'Hillary',
      cognome: 'Clinton',
      isOnline: true,
      colore: 'red',
    },
    {
      nome: 'Elon',
      cognome: 'Musk',
      isOnline: false,
      colore: 'grey',
    },
    {
      nome: 'Tim',
      cognome: 'Cook',
      isOnline: true,
      colore: 'blue',
    },
    {
      nome: 'Simona',
      cognome: 'Ventura',
      isOnline: true,
      colore: 'pink',
    },
    {
      nome: 'Gesù',
      cognome: 'Nazareno',
      isOnline: true,
      colore: 'brown',
    },
  ];

  getPersone() {
    return this.persone;
  }

  getPersona(index: number) {
    return this.persone[index];
  }
}
