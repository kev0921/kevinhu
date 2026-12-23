import React from "react";
import { Box, BoxProps, forwardRef } from "@chakra-ui/react";

interface IGlassCard extends BoxProps {
  /** Adds the lift-on-hover effect. Only use it on cards that are links. */
  interactive?: boolean;
}

const GlassCard = forwardRef<IGlassCard, "div">(
  ({ interactive = false, ...rest }, ref) => (
    <Box
      ref={ref}
      position="relative"
      overflow="hidden"
      bg="card.bg"
      border="1px solid"
      borderColor="card.border"
      borderRadius="24px"
      sx={{
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        // The link inside covers the card, so keyboard focus is shown here.
        ...(interactive && {
          "&:has(a:focus-visible)": {
            borderColor: "accent.border",
            boxShadow: "outline",
          },
        }),
      }}
      transition="transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease"
      {...(interactive && {
        role: "group",
        _hover: {
          transform: "translateY(-4px)",
          borderColor: "accent.border",
          boxShadow: "0 12px 40px rgba(120, 80, 255, 0.14)",
        },
      })}
      {...rest}
    />
  )
);

export default GlassCard;
