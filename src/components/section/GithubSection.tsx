/* eslint-disable react/no-unescaped-entities */
import React from "react";
import { Heading, SlideFade, Box, SimpleGrid } from "@chakra-ui/react";
import GithubCard from "../GithubCard";
import Paragraph from "../Paragraph";
import { GitRepo } from "../../types/gitRepo";

interface IGithubSection {
  repos: GitRepo[];
}

const GithubSection: React.FC<IGithubSection> = ({ repos }) => {
  if (!repos) return <></>;
  return (
    <SlideFade in offsetY={80} delay={0.2}>
      <Heading
        as="h1"
        fontSize={{ base: "24px", md: "30px", lg: "36px" }}
        mb={3}
      >
        GitHub
      </Heading>
      <Paragraph>
        List of my top featured GitHub repositories. 🔖
        <br />
        Feel free to pay a visit!
      </Paragraph>
      <Box my={5}>
        <SimpleGrid columns={[1, 1, 2]} spacing={4} mt={4}>
          {repos.map((repo) => (
            <GithubCard gitRepo={repo} key={repo.name} />
          ))}
        </SimpleGrid>
      </Box>
    </SlideFade>
  );
};

export default GithubSection;
