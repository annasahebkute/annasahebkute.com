import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { AngularFireModule } from '@angular/fire/compat';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { AngularFireStorageModule } from '@angular/fire/compat/storage';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { AngularFireDatabaseModule } from '@angular/fire/compat/database';
import { environment } from '../environments/environment';

// components admin
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SignInComponent } from './components/sign-in/sign-in.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { VerifyEmailComponent } from './components/verify-email/verify-email.component';
import {AdminProjectsComponent} from './components/admin-page/admin-projects/admin-projects.component';
import { AdminMobileappsComponent} from './components/admin-page/admin-mobileapps/admin-mobileapps.component';
import { AdminEcommerceComponent } from './components/admin-page/admin-ecommerce/admin-ecommerce.component';
import { AdminWebsitesportfolioComponent } from './components/admin-page/admin-websitesportfolio/admin-websitesportfolio.component'; 
import { AdminPhotographyComponent } from './components/admin-page/admin-photography/admin-photography.component'; 
import { AdminPaintingsComponent } from './components/admin-page/admin-paintings/admin-paintings.component';
import { AdminIconComponent } from './components/admin-page/admin-icon/admin-icon.component';

// routing
import { AppRoutingModule } from './app-routing.module';

// service
import { AuthService } from './shared/services/auth.service';
import { HomeComponent } from './components/frontend-page/home/home.component';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { AdminHeaderComponent } from './shared/admin-header/admin-header.component';
import { AdminNavComponent } from './shared/admin-nav/admin-nav.component';

import { BannerComponent } from './components/frontend-page/home/components/banner/banner.component';
import { MyallskillComponent } from './components/frontend-page/home/components/myallskill/myallskill.component';
import { HomeIconComponent } from './components/frontend-page/home/components/home-icon/home-icon.component';
import { SelectiveWorkComponent } from './components/frontend-page/home/components/selective-work/selective-work.component';
import { BreadcrumbComponent } from './shared/breadcrumb/breadcrumb.component';

//Pages
import { AboutComponent } from './components/frontend-page/about/about.component';
import { MyworkComponent } from './components/frontend-page/mywork/mywork.component';
import { ApplicationComponent } from './components/frontend-page/mywork/application/application.component';
import { EquinixComponent } from './components/frontend-page/mywork/application/equinix/equinix.component';
import { EcommerceComponent } from './components/frontend-page/mywork/ecommerce/ecommerce.component';
import { WebsitesportfolioComponent } from './components/frontend-page/mywork/websitesportfolio/websitesportfolio.component';
import { FormsModule } from '@angular/forms';  // ← Add this

//aplications
import { CloudeaonssbiaComponent } from "./components/frontend-page/mywork/application/cloudeaonssbia/cloudeaonssbia.component";
import { GraphiterxComponent } from "./components/frontend-page/mywork/application/graphiterx/graphiterx.component";
import { GwsComponent } from "./components/frontend-page/mywork/application/gws/gws.component";
import { SuperdComponent } from "./components/frontend-page/mywork/application/superd/superd.component";
import { WorxmeetComponent } from "./components/frontend-page/mywork/application/worxmeet/worxmeet.component";

//mobileapps
import {MobileappComponent } from "./components/frontend-page/mywork/mobileapp/mobileapp.component";
import {CallaldaleelComponent} from "./components/frontend-page/mywork/mobileapp/callaldaleel/callaldaleel.component";
import {ShallComponent } from "./components/frontend-page/mywork/mobileapp/shall/shall.component";
import {SummitsolutionComponent} from "./components/frontend-page/mywork/mobileapp/summitsolution/summitsolution.component";
import {YaseermortgageservicesComponent} from "./components/frontend-page/mywork/mobileapp/yaseermortgageservices/yaseermortgageservices.component";

//photography
import {PhotographyComponent} from "./components/frontend-page/photography/photography.component";

//paintings
import { PaintingsComponent } from './components/frontend-page/paintings/paintings.component';

//icon
import { IconComponent } from './components/frontend-page/icon/icon.component';



@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    AdminProjectsComponent,
    AdminMobileappsComponent,
    AdminEcommerceComponent,
    AdminWebsitesportfolioComponent,
    AdminPhotographyComponent,
    SignInComponent,
    SignUpComponent,
    ForgotPasswordComponent,
    VerifyEmailComponent,
    HomeComponent,
    HeaderComponent,
    FooterComponent,
    AboutComponent,
    MyworkComponent,
    BannerComponent,
    MyallskillComponent,
    HomeIconComponent,
    SelectiveWorkComponent,
    ApplicationComponent,
    EquinixComponent,
    CloudeaonssbiaComponent,
    GraphiterxComponent,
    GwsComponent,
    SuperdComponent,
    WorxmeetComponent,
    MobileappComponent,
    CallaldaleelComponent,
    ShallComponent,
    SummitsolutionComponent,
    YaseermortgageservicesComponent,
    EcommerceComponent,
    WebsitesportfolioComponent,
    BreadcrumbComponent,
    PhotographyComponent,
    PaintingsComponent,
    AdminPaintingsComponent,
    AdminIconComponent,
    IconComponent,
    AdminHeaderComponent,
    AdminNavComponent 
  ],
  imports: [
    BrowserModule,
    FormsModule,  // ← Important for [(ngModel)]
    AngularFireModule.initializeApp(environment.firebase),
    AngularFireAuthModule,
    AngularFirestoreModule,
    AngularFireStorageModule,
    AngularFireDatabaseModule,
    AppRoutingModule,
  ],
  providers: [AuthService],
  bootstrap: [AppComponent],
})

export class AppModule {}