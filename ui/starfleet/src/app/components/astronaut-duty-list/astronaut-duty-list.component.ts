import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AstronautDutyService } from '../../services/astronaut-duty.service';
import { AstronautDuty, CreateAstronautDutyRequest } from '../../models';
import { AstronautDutyFormComponent } from '../astronaut-duty-form/astronaut-duty-form.component';  // Re-add this


@Component({
  selector: 'app-astronaut-duty-list',
  standalone: true,
  imports: [CommonModule, FormsModule, AstronautDutyFormComponent],
  templateUrl: './astronaut-duty-list.component.html',
  styleUrls: ['./astronaut-duty-list.css']
})
export class AstronautDutyListComponent implements OnInit {
  duties: AstronautDuty[] = [];
  isFormOpen = false;
  isLoading = false;
  errorMessage = '';
  searchName = '';
  hasSearched = false;

  constructor(private dutyService: AstronautDutyService) {}

  ngOnInit() {
    // Don't load anything by default - user must search by name
  }

  searchDuties() {
    if (!this.searchName.trim()) {
      this.errorMessage = 'Please enter a name to search';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.hasSearched = true;
    
    this.dutyService.getAstronautDutiesByName(this.searchName.trim()).subscribe({
      next: (response: any) => {
        console.log('Duties response:', response);
        if (response.success) {
          if (response.astronautDuties && response.astronautDuties.length) {
            this.duties = response.astronautDuties;
          } else {
            this.duties = [];
          }
        } else {
          this.errorMessage = response.message || 'Failed to load duties';
          this.duties = [];
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error loading duties. Please try again.';
        this.duties = [];
        this.isLoading = false;
        console.error('Error loading duties:', error);
      }
    });
  }

  openForm() {
    this.isFormOpen = true;
  }

  closeForm() {
    this.isFormOpen = false;
  }

  onSubmitDuty(duty: CreateAstronautDutyRequest) {
  console.log('Submitting duty:', duty);
  console.log('Duty JSON:', JSON.stringify(duty));
  
  this.dutyService.createAstronautDuty(duty).subscribe({
    next: (response: any) => {
      console.log('Create duty response:', response);
      if (response.success) {
        this.closeForm();
        if (this.searchName && duty.Name.toLowerCase() === this.searchName.toLowerCase()) {
          this.searchDuties();
        }
      } else {
        this.errorMessage = response.message || 'Failed to create duty';
      }
    },
    error: (error) => {
      console.error('Full error:', error);
      // Show the actual error message to the user
      if (error.error && typeof error.error === 'string') {
        this.errorMessage = error.error;
      } else {
        this.errorMessage = 'Error: Person not found or duty already exists. Please check the name matches exactly.';
      }
    }
  });
}

  formatDate(dateString: string | null): string {
    if (!dateString) return 'Present';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  }

  isCurrentDuty(duty: AstronautDuty): boolean {
    return !duty.dutyEndDate;
  }
}