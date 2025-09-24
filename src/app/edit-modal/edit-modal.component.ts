import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-edit-modal',
  templateUrl: './edit-modal.component.html',
  styleUrls: ['./edit-modal.component.css']
})
export class EditModalComponent {
  @Input() description = '';
  @Output() save = new EventEmitter<string>();
  @Output() cancel = new EventEmitter<void>();

  onSave() {
    if (this.description.trim() !== '') {
      this.save.emit(this.description);
    }
  }

  onCancel() {
    this.cancel.emit();
  }
}