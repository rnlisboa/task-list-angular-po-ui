import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PoModule, PoThemeService } from '@po-ui/ng-components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PoModule],
  template: `<router-outlet></router-outlet>`,
})
export class AppComponent {
  constructor(private poThemeService: PoThemeService) { }

  
}
