import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export class PeriodicElement {
  name: string = '';
  position: number = 0;
  weight: number = 0;
  symbol: string = '';
}

const ELEMENT_DATA: PeriodicElement[] = [
  { position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H' },
  { position: 2, name: 'Helium', weight: 4.0026, symbol: 'He' },
  { position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li' },
  { position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be' },
  { position: 5, name: 'Boron', weight: 10.811, symbol: 'B' },
  { position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C' },
  { position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N' },
  { position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O' },
  { position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F' },
  { position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne' },
];

@Injectable({
  providedIn: 'root'
})
export class ElementsService {

  private elements: BehaviorSubject<PeriodicElement[]> = new BehaviorSubject<PeriodicElement[]>([]);

  constructor() {
    this.initElements();
  }

  initElements() {
    this.elements.next(ELEMENT_DATA);
  }

  getElements(): Observable<PeriodicElement[]> {
    return this.elements.asObservable();
  }

  getElement(position: number): PeriodicElement | undefined {
    let items = this.elements.getValue()
    return items.find(elements => elements.position === position) as PeriodicElement;
  }

  clearElements() {
    this.elements.next([])
  }

  private nextPosition(current: PeriodicElement[]): number {
    return current.reduce((max, element) => Math.max(max, element.position), 0) + 1;
  }

  addElement(element: PeriodicElement) {   
    const current = this.elements.getValue();
    this.elements.next([
      ...current,
      {
        position: this.nextPosition(current),
        name: element.name,
        weight: element.weight,
        symbol: element.symbol
      }
    ]);
  
  }

  addFakeElement() {
    const current = this.elements.getValue();
    const position = this.nextPosition(current);
    this.elements.next([
      ...current,
      {
        position: position,
        name: 'Element ' + position,
        weight: Number((Math.random() * (100 - 1) + 1).toFixed(4)),
        symbol: 'E' + position
      }
    ]);
  }


  updateElement(item: PeriodicElement){
    let items = this.elements.getValue();
    let pos = items.findIndex( element => element.position === item.position);
    if (pos === -1){
      console.log("Element not foud", item.position);
      return;
    }
    items.splice(pos, 1, item);
    this.elements.next(items);
  }

  deleteElement(value: Number){
    let items = [...this.elements.getValue()];
    let pos = items.findIndex( element => element.position === value);
    if (pos === -1){
      console.log("Element to delete not foud", value);
      return;
    }
    items.splice(pos, 1);
    this.elements.next(items);
  }

}
