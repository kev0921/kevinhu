import React from "react";
import {
  Box,
  Flex,
  Heading,
  LinkBox,
  LinkOverlay,
  Text,
} from "@chakra-ui/react";
import GlassCard from "./GlassCard";
import Logo from "./Logo";
import SkillTags from "./SkillTags";
import { Company } from "../types/company";

interface IExperienceItem {
  item: Company;
  headingLevel?: "h2" | "h3";
}

const ExperienceItem: React.FC<IExperienceItem> = ({
  item,
  headingLevel = "h2",
}) => (
  <LinkBox as={GlassCard} interactive p={5}>
    <Flex gap={3} align="center">
      <Logo src={item.logo} alt="" fill={item.logoFill} />
      <Flex
        flex={1}
        minW={0}
        direction={{ base: "column", md: "row" }}
        justify="space-between"
        align={{ base: "start", md: "center" }}
        columnGap={4}
      >
        <Box>
          <Heading as={headingLevel} fontSize="md" fontWeight="700" lineHeight="1.3">
            <LinkOverlay
              href={item.url}
              isExternal
              _focusVisible={{ outline: "none" }}
            >
              {item.title}
            </LinkOverlay>
          </Heading>
          <Text fontSize="sm" fontWeight="500" color="text.secondary">
            {item.role}
          </Text>
        </Box>
        <Text fontSize="sm" color="text.muted" flexShrink={0}>
          {item.period}
        </Text>
      </Flex>
    </Flex>
    <SkillTags skills={item.skills} mt={4} />
  </LinkBox>
);

export default ExperienceItem;
