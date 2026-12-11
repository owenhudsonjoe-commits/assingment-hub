/**
 * Detect if the app is running inside a native APK/WebView
 * This checks for common WebView indicators and standalone mode
 */
export function isRunningInNativeApp(): boolean {
  // Check if running in standalone mode (installed PWA or WebView)
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
  
  // Check for Android WebView user agent indicators
  const userAgent = navigator.userAgent.toLowerCase();
  const isAndroidWebView = userAgent.includes('wv') || 
    (userAgent.includes('android') && userAgent.includes('version/'));
  
  // Check for Capacitor/Cordova
  const isCapacitor = !!(window as any).Capacitor;
  const isCordova = !!(window as any).cordova;
  
  // Check URL parameter (APK can load with ?app=true)
  const urlParams = new URLSearchParams(window.location.search);
  const hasAppParam = urlParams.get('app') === 'true';
  
  return isStandalone || isAndroidWebView || isCapacitor || isCordova || hasAppParam;
}
