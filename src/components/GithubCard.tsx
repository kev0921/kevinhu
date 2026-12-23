import React from "react";
import {
  Box,
  Flex,
  Heading,
  HStack,
  Icon,
  LinkBox,
  LinkOverlay,
  Text,
} from "@chakra-ui/react";
import { FiGithub } from "react-icons/fi";
import { BiStar, BiGitRepoForked } from "react-icons/bi";
import GlassCard from "./GlassCard";
import { GitRepo } from "../types/gitRepo";

interface IGithubCard {
  gitRepo: GitRepo;
}

const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#dea584",
  C: "#555555",
  "C++": "#f34b7d",
  Java: "#b07219",
  CSS: "#563d7c",
  HTML: "#e34c26",
  Swift: "#F05138",
  Kotlin: "#A97BFF",
  Vue: "#41b883",
  Ruby: "#701516",
  Shell: "#89e051",
};

const GithubCard: React.FC<IGithubCard> = ({ gitRepo }) => {
  const { name, description, language, stargazers_count, forks_count } = gitRepo;

  return (
    <LinkBox
      as={GlassCard}
      interactive
      display="flex"
      flexDirection="column"
      gap={2}
      h="100%"
      minH="130px"
      p={5}
    >
      <HStack spacing={2} align="start">
        <Icon as={FiGithub} mt="3px" color="text.muted" aria-hidden="true" />
        <Heading
          as="h2"
          fontSize="md"
          fontWeight="700"
          minW={0}
          overflowWrap="anywhere"
        >
          <LinkOverlay
            href={gitRepo.html_url}
            isExternal
            _focusVisible={{ outline: "none" }}
          >
            {name}
          </LinkOverlay>
        </Heading>
      </HStack>

      <Text
        fontSize="sm"
        lineHeight="1.6"
        color={description ? "text.secondary" : "text.muted"}
      >
        {description || "No description yet."}
      </Text>

      <Flex
        mt="auto"
        pt={1}
        gap={4}
        fontSize="xs"
        fontWeight="600"
        color="text.muted"
      >
        {language && (
          <HStack spacing={2}>
            <Box
              boxSize="10px"
              borderRadius="full"
              bg={languageColors[language] ?? "#888"}
              border="1px solid"
              borderColor="card.border"
            />
            <Text as="span">{language}</Text>
          </HStack>
        )}
        {stargazers_count > 0 && (
          <HStack spacing={1}>
            <Icon as={BiStar} boxSize={4} role="img" aria-label="Stars" />
            <Text as="span">{stargazers_count}</Text>
          </HStack>
        )}
        {forks_count > 0 && (
          <HStack spacing={1}>
            <Icon as={BiGitRepoForked} boxSize={4} role="img" aria-label="Forks" />
            <Text as="span">{forks_count}</Text>
          </HStack>
        )}
      </Flex>
    </LinkBox>
  );
};

export default GithubCard;
