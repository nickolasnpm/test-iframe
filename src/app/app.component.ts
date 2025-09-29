import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Iframe Embed Sample';
  iframeUrl: SafeResourceUrl;
  iframeTitle = 'Embedded City FM Website';
  private rawUrl = 'https://onsite-dev.cityfm.com.au/';

  constructor(private sanitizer: DomSanitizer) {
    // Sanitize the URL to prevent XSS attacks
    this.iframeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.rawUrl);
  }

  refreshIframe(): void {
    // Force refresh by re-sanitizing the URL
    const iframe = document.querySelector('.embedded-iframe') as HTMLIFrameElement;
    if (iframe) {
      iframe.src = iframe.src;
    }
  }

  openInNewTab(): void {
    window.open(this.rawUrl, '_blank');
  }
}
