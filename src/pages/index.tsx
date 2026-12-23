import React from "react";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  Icon,
  Link,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import NextLink from "next/link";
import useSWR from "swr";
import { BsFillBriefcaseFill } from "react-icons/bs";
import { FaGraduationCap } from "react-icons/fa";
import { FiArrowRight, FiMail } from "react-icons/fi";
import { IconType } from "react-icons";
import ProfileSection from "../components/section/ProfileSection";
import TechStackSection from "../components/section/TechStackSection";
import SlideIn from "../components/SlideIn";
import GlassCard from "../components/GlassCard";
import Logo from "../components/Logo";
import { companies, educations } from "../constant";
import { Company } from "../types/company";

const fetcher = (url: string) =>
  fetch(url).then((r) => {
    if (!r.ok) throw new Error(`Request failed: ${r.status}`);
    return r.json();
  });

interface ICardHeading {
  icon?: IconType;
  children: React.ReactNode;
}

const CardHeading: React.FC<ICardHeading> = ({ icon, children }) => (
  <Flex align="center" gap={2}>
    {icon && <Icon as={icon} color="accent.text" aria-hidden="true" />}
    <Heading
      as="h2"
      fontSize={{ base: "22px", md: "26px" }}
      fontWeight="700"
      letterSpacing="-0.02em"
    >
      {children}
    </Heading>
  </Flex>
);

interface ICompactItem {
  item: Company;
}

const CompactItem: React.FC<ICompactItem> = ({ item }) => (
  <Link
    href={item.url}
    isExternal
    display="flex"
    alignItems="center"
    gap={3}
    p={3}
    borderRadius="16px"
    bg="card.inner"
    border="1px solid"
    borderColor="card.border"
    transition="border-color 0.2s ease, transform 0.2s ease"
    _hover={{ borderColor: "accent.border", transform: "translateY(-2px)" }}
  >
    <Logo src={item.logo} alt="" size={40} fill={item.logoFill} />
    <Flex
      flex={1}
      minW={0}
      direction={{ base: "column", sm: "row" }}
      align={{ sm: "center" }}
      justify="space-between"
      columnGap={3}
    >
      <Box>
        <Text fontSize="sm" fontWeight="600">
          {item.title}
        </Text>
        <Text fontSize="xs" color="text.secondary">
          {item.role}
        </Text>
      </Box>
      <Text fontSize="xs" color="text.muted" flexShrink={0}>
        {item.period}
      </Text>
    </Flex>
  </Link>
);

export default function Home() {
  const { data } = useSWR("/api/spotify", fetcher);

  return (
    <Container maxW="container.lg" my={{ base: 8, md: 12 }} px={{ base: 4, md: 6 }}>
      <ProfileSection song={data} />

      <SimpleGrid mt={4} columns={{ base: 1, lg: 2 }} spacing={4}>
        <SlideIn index={2}>
          <GlassCard h="100%" p={{ base: 4, sm: 6 }}>
            <TechStackSection />
          </GlassCard>
        </SlideIn>

        <SlideIn index={3}>
          <GlassCard h="100%" p={{ base: 4, sm: 6 }}>
            <CardHeading icon={BsFillBriefcaseFill}>Experience</CardHeading>
            <VStack align="stretch" spacing={3} mt={4} mb={3}>
              {companies.slice(0, 3).map((company) => (
                <CompactItem key={company.title} item={company} />
              ))}
            </VStack>
            <Button
              as={NextLink}
              href="/experience"
              variant="ghost"
              h="44px"
              px={4}
              fontSize="sm"
              rounded="full"
              color="accent.text"
              rightIcon={<FiArrowRight />}
              _hover={{ bg: "accent.subtle" }}
            >
              View all experience
            </Button>
          </GlassCard>
        </SlideIn>

        <SlideIn index={4}>
          <GlassCard h="100%" p={{ base: 4, sm: 6 }}>
            <CardHeading icon={FaGraduationCap}>Education</CardHeading>
            <VStack align="stretch" spacing={3} mt={4}>
              {educations.map((education) => (
                <CompactItem key={education.title} item={education} />
              ))}
            </VStack>
          </GlassCard>
        </SlideIn>

        <SlideIn index={5}>
          <GlassCard h="100%" p={{ base: 4, sm: 6 }}>
            <CardHeading>Let&apos;s Connect</CardHeading>
            <Text mt={3} mb={4} fontSize="sm" color="text.secondary" lineHeight="1.6">
              Have a project idea, want to collaborate, or just say hi?
              I&apos;d love to hear from you.
            </Text>
            <Button
              as={NextLink}
              href="/contact"
              variant="gradient"
              h="44px"
              px={6}
              leftIcon={<FiMail />}
            >
              Get in Touch
            </Button>
          </GlassCard>
        </SlideIn>
      </SimpleGrid>
    </Container>
  );
}
