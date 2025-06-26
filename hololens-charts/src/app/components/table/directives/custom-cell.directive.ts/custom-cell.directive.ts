import { Directive, inject, input, TemplateRef } from '@angular/core';

@Directive({
  selector: 'ng-template[appCustomTableCell]',
  standalone: true,
})
export class CustomCellDirective {
  templateRef = inject(TemplateRef);
  field = input.required<string>();
}
