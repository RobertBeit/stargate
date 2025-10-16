import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CreateAstronautDutyRequest } from '../../models';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-astronaut-duty-form',
   standalone: true,  // Add this
  imports: [CommonModule, FormsModule],
  templateUrl: './astronaut-duty-form.component.html',
  styleUrls: ['./astronaut-duty-form.css']
})
export class AstronautDutyFormComponent {
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();
  @Output() submit = new EventEmitter<CreateAstronautDutyRequest>();

  dutyForm: CreateAstronautDutyRequest = {
    Name: '',
    Rank: '',
    DutyTitle: '',
    DutyStartDate: '',
    DutyEndDate: '',
  };
  
  isSubmitting = false;

  onClose() {
    this.resetForm();
    this.close.emit();
  }

  onSubmit() {
    if (this.isFormValid()) {
      this.isSubmitting = true;
      this.submit.emit({ ...this.dutyForm });
      this.resetForm();
     
    }
  }

  isFormValid(): boolean {
    return !!(
      this.dutyForm.Name.trim() &&
      this.dutyForm.Rank.trim() &&
      this.dutyForm.DutyTitle.trim() &&
      this.dutyForm.DutyStartDate
    );
  }

  resetForm() {
    this.dutyForm = {
      Name: '',
      Rank: '',
      DutyTitle: '',
      DutyStartDate: '',
      DutyEndDate: ''
    };
  }

  resetSubmitting() {
    this.isSubmitting = false;
  }
}