import React from "react";
import { Box, BoxProps } from "@chakra-ui/react";

interface ISlideIn extends BoxProps {
  /** Position in a list, used to stagger the entrance. */
  index?: number;
}

// CSS-driven entrance (see `.slide-in` in globals.css). It never hides content,
// and is switched off for people who prefer reduced motion.
const SlideIn: React.FC<ISlideIn> = ({ index = 0, style, ...rest }) => (
  <Box
    className="slide-in"
    style={{ animationDelay: `${Math.min(index, 6) * 60}ms`, ...style }}
    {...rest}
  />
);

export default SlideIn;
