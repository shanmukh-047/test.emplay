import { Component, OnInit } from '@angular/core';
import { Card } from './card.model';
import { CardService } from './card.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  cards: Card[] = [];
  editingCard: Card | null = null;

  constructor(private cardService: CardService) {}

  ngOnInit() {
    this.cardService.getCards().subscribe(data => this.cards = data);
  }

  editCard(card: Card) {
    this.editingCard = { ...card };
  }

  saveEdit(description: string) {
    if (this.editingCard) {
      const card = this.cards.find(c => c.id === this.editingCard!.id);
      if (card) card.description = description;
      this.editingCard = null;
    }
  }

  cancelEdit() {
    this.editingCard = null;
  }
}