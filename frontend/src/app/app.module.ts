import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouteReuseStrategy, RouterModule } from '@angular/router';

import { AppComponent } from './app.component';
import { appRoutes } from './app.routes';
import { HomeModule } from './home/home.module';
import { AuthModule } from './auth/auth.module';
import { RecordsModule } from './records/records.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    RouterModule.forRoot(appRoutes),
    HomeModule,
    AuthModule,
    RecordsModule,
  ],
  providers: [{ provide: RouteReuseStrategy, useValue: {} }],
  bootstrap: [AppComponent],
})
export class AppModule {}