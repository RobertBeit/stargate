import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { Person } from '../../models';

@Component({
  selector: 'app-person-form',
  templateUrl: './person-form.component.html',
  styleUrls: ['./person-form.css']
})
export class PersonFormComponent implements OnChanges {
  @Input() isOpen = false;
  @Input() person: Person | null = null;  // If provided, we're editing
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<{ id?: number, name: string }>();

  personName = '';
  isSubmitting = false;
  isEditMode = false;

  ngOnChanges(changes: SimpleChanges) {
    // When person input changes, update the form
    if (changes['person']) {
      if (this.person) {
        this.isEditMode = true;
        this.personName = this.person.name;
      } else {
        this.isEditMode = false;
        this.personName = '';
      }
    }
  }

  onClose() {
    this.personName = '';
    this.isEditMode = false;
    this.close.emit();
  }

  onSubmit() {
    if (this.personName.trim()) {
      this.isSubmitting = true;
      
      if (this.isEditMode && this.person) {
        // Update existing person
        this.submit.emit({ id: this.person.personId, name: this.personName.trim() });
      } else {
        // Create new person
        this.submit.emit({ name: this.personName.trim() });
      }
      
      this.personName = '';
    }
  }

  resetSubmitting() {
    this.isSubmitting = false;
  }

  getTitle(): string {
    return this.isEditMode ? 'Edit Person' : 'Add New Person';
  }

  getButtonText(): string {
    if (this.isSubmitting) {
      return this.isEditMode ? 'Updating...' : 'Adding...';
    }
    return this.isEditMode ? 'Update Person' : 'Add Person';
  }
}