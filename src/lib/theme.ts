export const THEME_STORAGE_KEY = 'color-system-variant';

export const themeInitScript = `(function(){try{var v=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})||'default-light';var p=v.split('-');var t=p[0];var m=p[1];var r=document.documentElement;r.classList.remove('default-light','default-dark','training-light','training-dark','ocean-light','ocean-dark','light','dark','training','ocean');if(v!=='default-light'){r.classList.add(v);}if(m){r.classList.add(m);}if(t&&t!=='default'){r.classList.add(t);}}catch(e){}})();`;
