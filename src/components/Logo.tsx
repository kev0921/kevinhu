import React from "react";
import Image from "next/image";
import { Box } from "@chakra-ui/react";

interface ILogo {
  src: string;
  alt: string;
  size?: number;
  /** Crop to fill the tile instead of fitting the whole logo inside it. */
  fill?: boolean;
}

// Logos sit on a white tile: several are dark on transparent and would
// otherwise disappear in dark mode.
const Logo: React.FC<ILogo> = ({ src, alt, size = 44, fill = false }) => (
  <Box
    boxSize={`${size}px`}
    p={fill ? 0 : "3px"}
    flexShrink={0}
    bg="white"
    border="1px solid"
    borderColor="card.border"
    borderRadius="12px"
    overflow="hidden"
  >
    <Image
      src={src}
      alt={alt}
      width={size * 2}
      height={size * 2}
      style={{
        width: "100%",
        height: "100%",
        objectFit: fill ? "cover" : "contain",
        borderRadius: 8,
      }}
    />
  </Box>
);

export default Logo;
