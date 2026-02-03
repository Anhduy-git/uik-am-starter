import {Component, HostBinding, inject} from '@angular/core';
import {MatSidenavModule} from "@angular/material/sidenav";
import {UikAmModule, UikLayoutBreakpointObserverService, UikSidenavService} from "@visiativ/uik-am";
import {MatIcon} from "@angular/material/icon";
import {MatBadgeModule} from '@angular/material/badge';
import {MatToolbar} from '@angular/material/toolbar';
import {MatButton, MatIconButton} from '@angular/material/button';
import {toSignal} from '@angular/core/rxjs-interop';
import {ActivatedRoute, NavigationEnd, Router, RouterLink} from '@angular/router';
import {BasketService} from '../../../features/basket/shared/basket.service';
import {filter, map} from 'rxjs';

@Component({
  selector: 'app-page-header',
  imports: [
    MatSidenavModule,
    UikAmModule,
    MatIcon,
    MatToolbar,
    MatBadgeModule,
    MatIconButton,
    MatButton,
    RouterLink,
  ],
  templateUrl: './page-header.component.html'
})
export class PageHeaderComponent {
  @HostBinding('class') class = 'app-page-header';

  private readonly layoutBreakpointObserverService = inject(UikLayoutBreakpointObserverService);
  private readonly sidenavService = inject(UikSidenavService);
  private readonly basketService = inject(BasketService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  layoutMatchesSmallViewport = toSignal(this.layoutBreakpointObserverService.matchesSmallViewport$);

  basketCount = this.basketService.basketCount;

  toggleSidenav() {
    this.sidenavService.toggleSidenav();
  }

  pageTitle = toSignal(
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd),
      map(() => {
        let current = this.route;
        while (current.firstChild) {
          current = current.firstChild;
        }
        return current.snapshot.data['title'] ?? '';
      })
    ),
    { initialValue: '' }
  );
}
