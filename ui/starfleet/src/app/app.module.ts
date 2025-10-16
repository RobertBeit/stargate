import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PersonListComponent } from './components/person-list/person-list.component';
import { PersonDetailComponent } from './components/person-detail/person-detail.component';
import { AstronautDutyListComponent } from './components/astronaut-duty-list/astronaut-duty-list.component';
import { AstronautDutyFormComponent } from './components/astronaut-duty-form/astronaut-duty-form.component';
import { PersonFormComponent } from './components/person-form/person-form.component';
import { LoadingSpinnerComponent } from './components/loading-spinner/loading-spinner.component';
import { ErrorMessageComponent } from './components/error-message/error-message.component';
import { HeaderComponent } from './components/header/header.component';
import { NavigationComponent } from './components/navigation/navigation.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';  
import { HttpClientModule } from '@angular/common/http'; 


@NgModule({
  declarations: [
     AppComponent,
    
    PersonDetailComponent,
    PersonListComponent,
  
  
    PersonFormComponent,
    LoadingSpinnerComponent,
    ErrorMessageComponent,
    HeaderComponent,
   
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule, 
    BrowserAnimationsModule,
    NavigationComponent,
    HttpClientModule,
  ],

  
  providers: [],
  bootstrap: [AppComponent] 
})
export class AppModule { }
