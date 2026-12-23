import React from "react";
import { Box, BoxProps } from "@chakra-ui/react";

interface IFadeIn extends BoxProps {
  /** Position in a list, used to stagger the entrance. */
  index?: number;
}

// CSS-driven entrance (see `.fade-in` in globals.css). It runs before React has
// loaded and is switched off for people who prefer reduced motion.
const FadeIn: React.FC<IFadeIn> = ({ index = 0, style, ...rest }) => (
  <Box
    className="fade-in"
    style={{ animationDelay: `${Math.min(index, 6) * 60}ms`, ...style }}
    {...rest}
  />
);

export default FadeIn;
