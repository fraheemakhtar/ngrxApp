import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

// NgRx imports
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

// App imports
import { AppComponent } from './app.component';
import { reducers } from './store/reducers';
import { TodoEffects } from './store/effects/todo.effects';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    
    // NgRx Store Configuration
    StoreModule.forRoot(reducers, {
      runtimeChecks: {
        strictStateImmutability: true,
        strictActionImmutability: true,
        strictStateSerializability: true,
        strictActionSerializability: true,
        strictActionWithinNgZone: true,
        strictActionTypeUniqueness: true
      }
    }),
    
    // NgRx Effects Configuration
    EffectsModule.forRoot([TodoEffects]),
    
    // NgRx Store DevTools Configuration
    // This enables the Redux DevTools browser extension integration
    StoreDevtoolsModule.instrument({
      maxAge: 25, // Retains last 25 states
      logOnly: !isDevMode(), // Restrict to log-only mode in production
      autoPause: true, // Pauses recording actions when the extension window is not open
      trace: false, // Include stack trace for every dispatched action
      traceLimit: 75, // Maximum stack trace frames to be stored
      connectInZone: true // Connect in Angular zone for better change detection
    })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
