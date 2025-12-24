import { PaletteColorOptions as MuiPaletteColorOptions, Theme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    bg: {
      blue: {
        aliceBlue: string;
        superBlue: string;
      };
      blurr: string;
    };
    border: {
      gray: {
        mid: string;
        light: string;
      };
    };
    notification: {
      highlight: string;
    };
  }

  interface PaletteOptions {
    bg?: {
      blue?: {
        aliceBlue?: string;
        superBlue?: string;
      };
      blurr?: string;
    };
    border: {
      gray: {
        mid: string;
        light: string;
      };
    };
    notification: {
      highlight: string;
    };
  }

  interface Theme {
    palette: Palette;
  }

  interface ThemeOptions {
    palette?: PaletteOptions;
  }
}
