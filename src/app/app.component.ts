import { AfterViewInit, Component, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements AfterViewInit, OnDestroy {
  private runtimeScript?: HTMLScriptElement;

  ngAfterViewInit(): void {
    this.runtimeScript = document.createElement('script');
    this.runtimeScript.src = 'assets/js/portfolio-runtime.js';
    this.runtimeScript.defer = true;
    this.runtimeScript.onerror = () => console.error('Unable to load portfolio interactions.');
    document.body.appendChild(this.runtimeScript);
  }

  ngOnDestroy(): void {
    this.runtimeScript?.remove();
  }
}
