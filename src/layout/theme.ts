import { extendTheme } from "@chakra-ui/react";

const config = {
  useSystemColorMode: false,
  initialColorMode: "dark",
};

// Colours that depend on the colour mode are semantic tokens rather than
// `useColorModeValue` calls. They compile to CSS variables, so the server HTML
// is already correct for both modes and there is no flash while React loads.
const semanticTokens = {
  colors: {
    "page.bg": { default: "#f0f2f5", _dark: "#0a0a14" },
    "text.primary": { default: "gray.800", _dark: "whiteAlpha.900" },
    "text.secondary": { default: "gray.600", _dark: "whiteAlpha.800" },
    "text.muted": { default: "#566176", _dark: "whiteAlpha.700" },
    "accent.text": { default: "#5a3fd6", _dark: "#a78bfa" },
    "accent.subtle": {
      default: "rgba(120, 80, 255, 0.08)",
      _dark: "rgba(120, 80, 255, 0.15)",
    },
    "accent.border": {
      default: "rgba(120, 80, 255, 0.35)",
      _dark: "rgba(140, 105, 255, 0.5)",
    },
    "card.bg": {
      default: "rgba(255, 255, 255, 0.65)",
      _dark: "rgba(255, 255, 255, 0.04)",
    },
    "card.inner": {
      default: "rgba(255, 255, 255, 0.7)",
      _dark: "rgba(255, 255, 255, 0.05)",
    },
    "card.border": {
      default: "rgba(24, 24, 60, 0.1)",
      _dark: "rgba(255, 255, 255, 0.1)",
    },
    "nav.bg": {
      default: "rgba(255, 255, 255, 0.82)",
      _dark: "rgba(22, 20, 42, 0.82)",
    },
    "nav.hover": {
      default: "rgba(24, 24, 60, 0.06)",
      _dark: "rgba(255, 255, 255, 0.1)",
    },
    "input.bg": {
      default: "rgba(255, 255, 255, 0.8)",
      _dark: "rgba(255, 255, 255, 0.05)",
    },
    "input.border": {
      default: "rgba(24, 24, 60, 0.45)",
      _dark: "rgba(255, 255, 255, 0.35)",
    },
    "spotify.text": { default: "#12752f", _dark: "#1ED760" },
  },
  shadows: {
    nav: {
      default: "0 4px 30px rgba(0, 0, 0, 0.08)",
      _dark: "0 4px 30px rgba(0, 0, 0, 0.4)",
    },
    outline: {
      default: "0 0 0 3px rgba(90, 63, 214, 0.65)",
      _dark: "0 0 0 3px rgba(167, 139, 250, 0.8)",
    },
  },
};

const theme = extendTheme({
  config,
  semanticTokens,
  fonts: {
    heading: "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif",
  },
  styles: {
    global: {
      body: {
        bg: "page.bg",
        color: "text.primary",
        transition: "background 0.3s ease",
      },
      "::selection": {
        background: "rgba(120, 160, 255, 0.3)",
      },
    },
  },
  components: {
    Button: {
      variants: {
        // Primary call to action. The gradient is dark enough for white text.
        gradient: {
          color: "white",
          bgGradient: "linear(to-r, #6b4ced, #2f6fe4)",
          rounded: "full",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          _hover: {
            bgGradient: "linear(to-r, #5d3fe0, #2562d3)",
            transform: "translateY(-2px)",
            boxShadow: "0 8px 25px rgba(120, 80, 255, 0.35)",
            _disabled: {
              bgGradient: "linear(to-r, #6b4ced, #2f6fe4)",
              transform: "none",
            },
          },
          _active: { transform: "scale(0.98)" },
        },
        glass: {
          color: "text.primary",
          bg: "card.inner",
          border: "1px solid",
          borderColor: "card.border",
          rounded: "full",
          transition: "transform 0.2s ease, border-color 0.2s ease",
          _hover: {
            borderColor: "accent.border",
            transform: "translateY(-2px)",
          },
          _active: { transform: "scale(0.98)" },
        },
      },
    },
  },
});

export default theme;
