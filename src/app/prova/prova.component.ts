import {
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
  AfterViewInit,
} from '@angular/core';

@Component({
  selector: 'app-prova',
  standalone: false,
  templateUrl: './prova.component.html',
  styleUrl: './prova.component.css',
})
export class ProvaComponent implements OnInit, OnChanges, AfterViewInit {
  @ViewChild('inputSaluti') valoreInput!: ElementRef<HTMLInputElement>;

  @Input() data: any;

  ngOnInit(): void {
    console.log(this.valoreInput);
  }

  title = 'pagina-di-prova';
  daVedere = true;
  constructor() {}

  ngAfterViewInit(): void {
    console.log(this.valoreInput);
  }

  ngOnChanges(changes: SimpleChanges): void {
    // Log changes and update title if data changes
    console.log('Input changes:', changes);
    if (changes['data'] && changes['data'].currentValue) {
      this.title = `pagina-di-prova - ${changes['data'].currentValue}`;
    }
  }

  onClick() {
    console.log(this.valoreInput.nativeElement.value);
  }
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
