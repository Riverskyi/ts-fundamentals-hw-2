declare module "simplelightbox" {
  export interface SimpleLightboxOptions {
    captions?: boolean;
    captionsData?: "alt" | "title" | "data-title";
    captionDelay?: number;
    captionPosition?: "bottom" | "top";
    animationSpeed?: number;
    fadeSpeed?: number;
    overlayOpacity?: number;
    loop?: boolean;
    nav?: boolean;
    close?: boolean;
    docClose?: boolean;
    disableScroll?: boolean;
    uniqueImages?: boolean;
  }

  export default class SimpleLightbox {
    constructor(selector: string, options?: SimpleLightboxOptions);
    refresh(): this;
  }
}
