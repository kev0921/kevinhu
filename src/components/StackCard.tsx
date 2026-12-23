import React from "react";
import { Box, Link, Text } from "@chakra-ui/react";
import { TechStack } from "../types/social";

interface IStackCard {
  stack: TechStack;
}

const StackCard: React.FC<IStackCard> = ({ stack }) => {
  return (
    <Link
      href={stack.url}
      isExternal
      display="flex"
      alignItems="center"
      gap={{ base: 2, sm: 3 }}
      h="100%"
      minH="48px"
      px={{ base: 2.5, sm: 4 }}
      borderRadius="16px"
      bg="card.inner"
      border="1px solid"
      borderColor="card.border"
      transition="border-color 0.2s ease, color 0.2s ease, transform 0.2s ease"
      _hover={{
        color: "accent.text",
        borderColor: "accent.border",
        transform: "translateY(-2px)",
      }}
    >
      <Box as="span" flexShrink={0} aria-hidden="true">
        {stack.icon}
      </Box>
      <Text
        as="span"
        fontSize={{ base: "13px", sm: "sm" }}
        fontWeight="600"
        lineHeight="1.3"
      >
        {stack.name}
      </Text>
    </Link>
  );
};

export default StackCard;
