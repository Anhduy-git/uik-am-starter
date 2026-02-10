import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {
  UikAmModule,
  UikAppContextHandler,
  UikAppContextToAppTitleConverter
} from '@visiativ/uik-am';
import { Title } from '@angular/platform-browser';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UikAmModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit, OnDestroy {

  private appContextSubscription?: Subscription;

  constructor(
    private readonly uikAppContextHandler: UikAppContextHandler,
    private readonly uikAppContextToAppTitleConverter: UikAppContextToAppTitleConverter,
    private readonly titleService: Title
  ) {}

  ngOnInit(): void {
    // Subscribe to app context changes to update the title
    this.appContextSubscription =
      this.uikAppContextHandler.appContext$.subscribe(context => {
        const title =
          this.uikAppContextToAppTitleConverter.convert(context);
        this.titleService.setTitle(title);
      });

    // Set initial context
    this.uikAppContextHandler.setAppContext({
      applicationName: 'Visiativ UI Kit',
      title: 'ZBL Industries',
      subtitle: 'Product catalog'
    });
  }

  ngOnDestroy(): void {
    this.appContextSubscription?.unsubscribe();
  }
}
