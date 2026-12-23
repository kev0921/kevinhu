import React from "react";
import { Heading, Text, SimpleGrid } from "@chakra-ui/react";
import StackCard from "../StackCard";
import { techStacks } from "../../constant";

const TechStackSection = () => {
  return (
    <>
      <Heading
        as="h2"
        fontSize={{ base: "22px", md: "26px" }}
        fontWeight="700"
        letterSpacing="-0.02em"
      >
        Tech Stack
      </Heading>
      <Text mt={1} mb={4} fontSize="sm" color="text.muted">
        Tools and technologies I work with
      </Text>
      <SimpleGrid columns={{ base: 2, md: 4, lg: 2 }} spacing={3}>
        {techStacks.map((stack) => (
          <StackCard key={stack.name} stack={stack} />
        ))}
      </SimpleGrid>
    </>
  );
};

export default TechStackSection;
