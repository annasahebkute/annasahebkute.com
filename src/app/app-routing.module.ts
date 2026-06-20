// src/app/app-routing.module.ts

import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SignInComponent } from './components/sign-in/sign-in.component';
import { SignUpComponent } from './components/sign-up/sign-up.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { VerifyEmailComponent } from './components/verify-email/verify-email.component';
import { HomeComponent } from './components/frontend-page/home/home.component';
import { AboutComponent } from './components/frontend-page/about/about.component';
import { MyworkComponent } from './components/frontend-page/mywork/mywork.component';

// route admin guard 
import { AuthGuard } from './shared/guard/auth.guard';
import { AdminProjectsComponent } from './components/admin-page/admin-projects/admin-projects.component';  // Adjust path if needed
import { AdminMobileappsComponent } from './components/admin-page/admin-mobileapps/admin-mobileapps.component';  // Adjust path if needed
import { AdminEcommerceComponent } from './components/admin-page/admin-ecommerce/admin-ecommerce.component';  // Adjust path if needed
import { AdminWebsitesportfolioComponent } from './components/admin-page/admin-websitesportfolio/admin-websitesportfolio.component';  // Adjust path if needed
import { AdminPhotographyComponent } from './components/admin-page/admin-photography/admin-photography.component';  // Adjust path if needed
import { AdminPaintingsComponent } from './components/admin-page/admin-paintings/admin-paintings.component';
import { AdminIconComponent } from './components/admin-page/admin-icon/admin-icon.component';  // Adjust path if needed

//aplications
import { EquinixComponent } from './components/frontend-page/mywork/application/equinix/equinix.component';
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

//ecommerce
import { EcommerceComponent} from "./components/frontend-page/mywork/ecommerce/ecommerce.component";

//websitesportfolio
import {WebsitesportfolioComponent} from "./components/frontend-page/mywork/websitesportfolio/websitesportfolio.component";

//photography
import {PhotographyComponent} from "./components/frontend-page/photography/photography.component";

//paintings 
import { PaintingsComponent } from './components/frontend-page/paintings/paintings.component';

//icons
import { IconComponent } from './components/frontend-page/icon/icon.component';

import { Observable } from 'rxjs';



const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full', data: { breadcrumb: 'Home' } },
  { path: 'home', component: HomeComponent, data: { breadcrumb: 'Home' } },
  { path: 'about', component: AboutComponent, data: { breadcrumb: 'About' } },
  { path: 'mywork', component: MyworkComponent, data: { breadcrumb: 'My Work' } },
  { path: 'sign-in', component: SignInComponent, data: { breadcrumb: 'Sign In' } },
  { path: 'register-user', component: SignUpComponent, data: { breadcrumb: 'Register' } },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard], data: { breadcrumb: 'Dashboard' } },
  { path: 'forgot-password', component: ForgotPasswordComponent, data: { breadcrumb: 'Forgot Password' } },
  { path: 'verify-email-address', component: VerifyEmailComponent, data: { breadcrumb: 'Verify Email' } },

  //admin
  { path: 'admin/applications', component: AdminProjectsComponent, canActivate: [AuthGuard], data: { breadcrumb: 'Applications' }  },  // Updated path to '/admin/applications'
  { path: 'admin/mobileapps', component: AdminMobileappsComponent, canActivate: [AuthGuard], data: { breadcrumb: 'Mobile App' }  },  // Updated path to '/admin/applications'
  { path: 'admin/ecommerce', component: AdminEcommerceComponent, canActivate: [AuthGuard], data: { breadcrumb: 'Ecommerce App' }  },  // Updated path to '/admin/applications'
  { path: 'admin/websitesportfolio', component: AdminWebsitesportfolioComponent, canActivate: [AuthGuard], data: { breadcrumb: 'Websites Portfolio' }  },  // Updated path to '/admin/applications'
  { path: 'admin/photography', component: AdminPhotographyComponent, canActivate: [AuthGuard], data: { breadcrumb: 'Photography' }  },  // Updated path to '/admin/applications'
  { path: 'admin/paintings', component: AdminPaintingsComponent, canActivate: [AuthGuard], data: { breadcrumb: 'Paintings' }  },  // Updated path to '/admin/applications'
  { path: 'admin/icons', component: AdminIconComponent, canActivate: [AuthGuard], data: { breadcrumb: 'Icons' }  },  // Updated path to '/admin/applications'
  
  //applications
  { path: 'mywork/application/equinix', component: EquinixComponent, data: { breadcrumb: 'Equinix App' } },
  { path: 'mywork/application/cloudeaonssbia', component: CloudeaonssbiaComponent, data: { breadcrumb: 'Cloudeaonssbia App' } },
  { path: 'mywork/application/graphiterx', component: GraphiterxComponent, data: { breadcrumb: 'Graphiterx App' } },
  { path: 'mywork/application/gws', component: GwsComponent, data: { breadcrumb: 'GWS App' } },
  { path: 'mywork/application/superd', component: SuperdComponent, data: { breadcrumb: 'SuperD App' } },
  { path: 'mywork/application/worxmeet', component: WorxmeetComponent, data: { breadcrumb: 'WorxMeet App' } },
  { path: 'mywork/application', redirectTo: '/mywork/application/equinix', pathMatch: 'full' },  // Default to first application
  
  //mobileapps
  { path: 'mywork/mobileapp', component: MobileappComponent, data: { breadcrumb: 'Mobile Apps' } },
  { path: 'mywork/mobileapp/callaldaleel', component: CallaldaleelComponent, data: { breadcrumb: 'Call Al Daleel App' } },
  { path: 'mywork/mobileapp/shall', component: ShallComponent, data: { breadcrumb: 'Shall App' } },
  { path: 'mywork/mobileapp/summitsolution', component: SummitsolutionComponent, data: { breadcrumb: 'Summit Solution App' } },
  { path: 'mywork/mobileapp/yaseermortgageservices', component: YaseermortgageservicesComponent, data: { breadcrumb: 'Yaser Mortgage Services App' } },

  //ecommerce
  { path: 'mywork/ecommerce', component: EcommerceComponent, data: { breadcrumb: 'Ecommerce' } },
  
  //websitesportfolio
  { path: 'mywork/websitesportfolio', component: WebsitesportfolioComponent, data: { breadcrumb: 'Websites Portfolio' } },

  //photography 
  { path: 'photography', component: PhotographyComponent, data: { breadcrumb: 'Photography' } },

  //paintings   
  { path: 'paintings', component: PaintingsComponent, data: { breadcrumb: 'Paintings' } },

  //Icons  
  { path: 'icons', component: IconComponent, data: { breadcrumb: 'Icons' } },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    initialNavigation: 'enabledBlocking'
  })],
  exports: [RouterModule],
})

export class AppRoutingModule {}