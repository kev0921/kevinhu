import React from "react";
import NextImage from "next/image";
import {
  Box,
  Flex,
  Heading,
  Icon,
  LinkBox,
  LinkOverlay,
  Text,
} from "@chakra-ui/react";
import { FiArrowUpRight } from "react-icons/fi";
import GlassCard from "./GlassCard";
import SkillTags from "./SkillTags";
import { Project } from "../types/project";

interface ISideProjectCard {
  project: Project;
  /** Load the image straight away. Use for cards visible without scrolling. */
  priority?: boolean;
}

export const SideProjectCard: React.FC<ISideProjectCard> = ({
  project,
  priority = false,
}) => {
  return (
    <LinkBox
      as={GlassCard}
      interactive={Boolean(project.link)}
      display="flex"
      flexDirection="column"
      h="100%"
    >
      <Box
        position="relative"
        h={{ base: "180px", sm: "220px" }}
        overflow="hidden"
        borderBottom="1px solid"
        borderColor="card.border"
      >
        <NextImage
          src={project.imageUrl}
          alt={`Screenshot of ${project.alt}`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 480px, (min-width: 768px) 50vw, 100vw"
          style={{ objectFit: "cover", objectPosition: "top" }}
        />
      </Box>

      <Flex direction="column" flex={1} gap={2} p={5}>
        <Flex align="center" justify="space-between" gap={3}>
          <Heading as="h2" fontSize="lg" fontWeight="700">
            {project.link ? (
              <LinkOverlay
                href={project.link}
                isExternal
                _focusVisible={{ outline: "none" }}
              >
                {project.name}
              </LinkOverlay>
            ) : (
              project.name
            )}
          </Heading>
          {project.link && (
            <Icon
              as={FiArrowUpRight}
              aria-hidden="true"
              boxSize={5}
              color="text.muted"
              transition="color 0.2s ease, transform 0.2s ease"
              _groupHover={{
                color: "accent.text",
                transform: "translate(2px, -2px)",
              }}
            />
          )}
        </Flex>
        <Text fontSize="sm" color="text.secondary" lineHeight="1.6">
          {project.summary}
        </Text>
        <SkillTags skills={project.tech} mt="auto" pt={2} />
      </Flex>
    </LinkBox>
  );
};
