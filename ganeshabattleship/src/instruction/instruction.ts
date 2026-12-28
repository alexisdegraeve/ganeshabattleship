import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-instruction',
  imports: [RouterModule],
  templateUrl: './instruction.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './instruction.scss',
})
export class InstructionComponent {

}
