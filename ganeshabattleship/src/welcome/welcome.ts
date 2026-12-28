import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-welcome',
  imports: [RouterModule],
  templateUrl: './welcome.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './welcome.scss',
})
export class WelcomeComponent {

}
