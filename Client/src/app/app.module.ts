import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { provideRouter, RouterOutlet } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { routes } from './app.routes';
import { LayoutComponent } from './components/layout/layout.component';
import { TopBarComponent } from './components/top-bar/top-bar.component';
import { HomeComponent } from './components/home/home.component';
import { MatIconModule } from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';

@NgModule({
  declarations: [
    AppComponent,
    LayoutComponent,
    TopBarComponent,
    HomeComponent,
  ],
  imports: [
    BrowserModule,
    RouterOutlet,
    MatIconModule,
    MatButtonModule,
    MatDividerModule
  ],
  providers: [
    provideRouter(routes),
    provideAnimationsAsync()
    ],
  bootstrap: [AppComponent]
})
export class AppModule {}