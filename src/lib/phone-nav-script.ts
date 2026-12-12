/**
 * Measures the phone menu (PhoneNav) and records how many of its links fit as
 * data-nav-fit on <html>: "all", or a number. CSS in globals.css does the
 * rest: it hides the links past that number in the row, shows them in the
 * More list instead, and hides More when everything fits.
 *
 * A plain script placed straight after the menu in the HTML, not React, so it
 * runs while the page is still being drawn. Done in a React effect, the menu
 * sat with no More until the page's JavaScript had loaded, which showed every
 * time the language switch loaded a new page.
 *
 * window.__gldPhoneNav is kept so PhoneNav can measure again after a
 * client-side page change, when React draws a new header and the observer
 * must follow it. It re-runs on every resize and once the web fonts arrive,
 * because the fallback font is narrower. 12 is the row's gap-3 in px.
 *
 * Lives outside PhoneNav.tsx because that is a client module, and a server
 * component importing a string from one gets a reference, not the string.
 */
export const phoneNavScript = `(function(){var w=window,d=document.documentElement;w.__gldPhoneNav=function(){var n=document.getElementById('phone-nav');if(w.__gldPhoneNavObs){w.__gldPhoneNavObs.disconnect();w.__gldPhoneNavObs=null;}if(!n)return;function m(){var s=n.querySelector('[data-measure]');var room=n.clientWidth;if(!s||!room)return;var c=s.children,x=[],i;for(i=0;i<c.length;i++)x.push(c[i].getBoundingClientRect().width);var more=x.pop(),g=12,all=0;for(i=0;i<x.length;i++)all+=x[i]+(i?g:0);if(all<=room){d.setAttribute('data-nav-fit','all');return;}var used=more,k=0;for(i=0;i<x.length;i++){if(used+g+x[i]>room)break;used+=g+x[i];k++;}d.setAttribute('data-nav-fit',String(k));}m();if(w.ResizeObserver){w.__gldPhoneNavObs=new ResizeObserver(m);w.__gldPhoneNavObs.observe(n);}if(document.fonts&&document.fonts.ready)document.fonts.ready.then(m);};w.__gldPhoneNav();})();`;
