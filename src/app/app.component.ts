import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'project-angular';

  persone = [{}];

  persone0 = [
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

  persone1 = [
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

  ngOnInit(): void {
    this.persone = this.persone0;
  }
  onClick() {
    console.log('onClick...');
    this.persone = this.persone1;
  }

  restore() {
    console.log('restore...');
    this.persone = this.persone0;
  }
}
