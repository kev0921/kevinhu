import React from "react";
import { Box, Button, Flex, Heading, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { FiMail } from "react-icons/fi";
import { resume, siteConfig } from "../../constant";
import SocialButton from "../SocialButton";
import SlideIn from "../SlideIn";
import ProfileImage from "../ProfileImage";
import SpotifySection from "./SpotifySection";
import { SpotifySong } from "../../types/spotify";

interface IProfileSection {
  song?: SpotifySong;
}

const ProfileSection: React.FC<IProfileSection> = ({ song }) => {
  return (
    <>
      <SlideIn
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        gap={6}
      >
        <Box>
          <Heading
            as="h1"
            fontSize={{ base: "32px", sm: "36px", md: "44px", lg: "54px" }}
            fontWeight="800"
            letterSpacing="-0.03em"
            lineHeight="1.1"
          >
            Hey, I&apos;m{" "}
            <Box as="span" className="gradient-text">
              Kevin
            </Box>{" "}
            <span className="waving-hand" aria-hidden="true">
              👋
            </span>
          </Heading>
          <Text
            mt={3}
            fontSize={{ base: "md", md: "lg" }}
            lineHeight="1.7"
            color="text.secondary"
            maxW="540px"
          >
            {siteConfig.author.bio}
          </Text>
          <Flex mt={5} gap={3} flexWrap="wrap">
            <Button
              as={NextLink}
              href="/contact"
              variant="gradient"
              h="44px"
              px={5}
              fontSize="sm"
              leftIcon={<FiMail />}
            >
              Contact Me
            </Button>
            <SocialButton social={resume} />
          </Flex>
        </Box>

        <ProfileImage
          size={136}
          alt={siteConfig.author.name}
          display={{ base: "none", md: "block" }}
          boxShadow="0 0 40px rgba(120, 80, 255, 0.2)"
        />
      </SlideIn>

      <SlideIn index={1} mt={{ base: 6, md: 8 }}>
        <SpotifySection song={song} />
      </SlideIn>
    </>
  );
};

export default ProfileSection;
