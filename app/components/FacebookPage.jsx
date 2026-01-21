'use client';
import { useEffect, useRef } from 'react';

export default function FacebookPage() {
  const containerRef = useRef(null);

  useEffect(() => {
    const renderFBPlugin = () => {
      if (!containerRef.current) return;

      // Clean up previous content
      containerRef.current.innerHTML = `
        <div
          class="fb-page"
          data-href="https://www.facebook.com/dalanzadgad.om.gov.mn"
          data-tabs="timeline"
          data-width="800"
          data-height="600"
          data-small-header="false"
          data-hide-cover="false"
          data-show-facepile="true"
          data-adapt-container-width="false"
        ></div>
      `;

      if (window.FB) {
        window.FB.XFBML.parse(containerRef.current);
      }
    };

    // Load SDK only once
    if (!window.FB) {
      const script = document.createElement('script');
      script.src = 'https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v17.0';
      script.async = true;
      script.crossOrigin = 'anonymous';
      script.onload = renderFBPlugin;
      document.body.appendChild(script);
    } else {
      renderFBPlugin();
    }

    // Re-render on resize
    window.addEventListener('resize', renderFBPlugin);
    return () => window.removeEventListener('resize', renderFBPlugin);
  }, []);

  return <div ref={containerRef} className="w-full flex justify-center pt-12" />;
}
