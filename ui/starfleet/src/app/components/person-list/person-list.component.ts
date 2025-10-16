import { Component, OnInit } from '@angular/core';
import { PersonService } from '../../services/person-service.service';
import { Person } from '../../models';

@Component({
  selector: 'app-person-list',
  templateUrl: './person-list.component.html',
  styleUrls: ['./person-list.css']
})
export class PersonListComponent implements OnInit {
  people: Person[] = [];
  isFormOpen = false;
  isLoading = false;
  errorMessage = '';
  selectedPerson: Person | null = null;
  searchName = '';

  constructor(private personService: PersonService) {}

  ngOnInit() {
    this.loadPeople();
  }

  loadPeople() {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.personService.getPeople().subscribe({
      next: (response: any) => {
        if (response.success) {
          if (response.people && response.people.length) {
            this.people = response.people;
          } else {
            this.people = [];
          }
        } else {
          this.errorMessage = response.message || 'Failed to load people';
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error loading people. Please try again.';
        this.isLoading = false;
        console.error('Error loading people:', error);
      }
    });
  }

  searchPerson() {
    if (!this.searchName.trim()) {
      // If search is empty, load all people
      this.loadPeople();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    
    this.personService.getPersonByName(this.searchName.trim()).subscribe({
      next: (response: any) => {
        if (response.success) {
          // API returns single person, convert to array
          this.people = response.person ? [response.person] : [];
        } else {
          this.errorMessage = response.message || 'Person not found';
          this.people = [];
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Person not found or error occurred.';
        this.people = [];
        this.isLoading = false;
        console.error('Error searching person:', error);
      }
    });
  }

  clearSearch() {
    this.searchName = '';
    this.loadPeople();
  }

  openCreateForm() {
    this.selectedPerson = null;
    this.isFormOpen = true;
  }

  openEditForm(person: Person) {
    this.selectedPerson = person;
    this.isFormOpen = true;
  }

  closeForm() {
    this.isFormOpen = false;
    this.selectedPerson = null;
  }

  onSubmitPerson(data: { id?: number, name: string }) {
    if (data.id) {
      // Update existing person
      this.personService.updatePerson(data.id, data.name).subscribe({
        next: (response) => {
          if (response.success) {
            this.closeForm();
            // Reload based on current search state
            if (this.searchName.trim()) {
              this.searchPerson();
            } else {
              this.loadPeople();
            }
          } else {
            this.errorMessage = response.message || 'Failed to update person';
          }
        },
        error: (error) => {
          this.errorMessage = 'Error updating person. Please try again.';
          console.error('Error updating person:', error);
        }
      });
    } else {
      // Create new person
      this.personService.createPerson(data.name).subscribe({
        next: (response) => {
          if (response.success) {
            this.closeForm();
            this.clearSearch(); // Clear search and show all
          } else {
            this.errorMessage = response.message || 'Failed to create person';
          }
        },
        error: (error) => {
          this.errorMessage = 'Error creating person. Please try again.';
          console.error('Error creating person:', error);
        }
      });
    }
  }

  viewPersonDetails(person: Person) {
    console.log('View details for:', person);
  }
}