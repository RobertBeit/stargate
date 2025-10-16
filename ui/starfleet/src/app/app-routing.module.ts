import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { PersonListComponent } from './components/person-list/person-list.component';
import { AstronautDutyListComponent } from './components/astronaut-duty-list/astronaut-duty-list.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'people', component: PersonListComponent },
  { path: 'astronauts', component: AstronautDutyListComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }