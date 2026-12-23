import React from "react";
import { Heading, Text } from "@chakra-ui/react";
import SlideIn from "./SlideIn";

interface IPageHeader {
  title: string;
  subtitle: string;
  as?: "h1" | "h2";
}

const PageHeader: React.FC<IPageHeader> = ({ title, subtitle, as = "h1" }) => (
  <SlideIn mb={{ base: 6, md: 8 }}>
    <Heading
      as={as}
      fontSize={{ base: "28px", md: "36px" }}
      fontWeight="800"
      letterSpacing="-0.03em"
    >
      {title}
    </Heading>
    <Text mt={1} fontSize={{ base: "sm", md: "md" }} color="text.muted">
      {subtitle}
    </Text>
  </SlideIn>
);

export default PageHeader;
