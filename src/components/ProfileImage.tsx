import React from "react";
import NextImage from "next/image";
import { Box, BoxProps } from "@chakra-ui/react";
import { siteConfig } from "../constant";

interface IProfileImage extends BoxProps {
  size: number;
  /** Leave empty where the picture sits next to the name. */
  alt?: string;
}

const ProfileImage: React.FC<IProfileImage> = ({ size, alt = "", ...rest }) => (
  <Box
    boxSize={`${size}px`}
    flexShrink={0}
    borderRadius="full"
    overflow="hidden"
    border="2px solid"
    borderColor="accent.border"
    {...rest}
  >
    <NextImage
      src={siteConfig.author.avatar}
      alt={alt}
      width={size}
      height={size}
      priority
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  </Box>
);

export default ProfileImage;
