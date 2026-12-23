import React from "react";
import {
  Box,
  Flex,
  HStack,
  IconButton,
  Link as ChakraLink,
  Stack,
  Text,
  useDisclosure,
  useOutsideClick,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { useRouter } from "next/router";
import { HamburgerIcon, CloseIcon } from "@chakra-ui/icons";
import { menuLinks, siteConfig } from "../constant";
import { ColorModeSwitcher } from "./ColorModeSwitcher";
import ProfileImage from "./ProfileImage";

interface INavLinks {
  isMobile?: boolean;
  onNavigate?: () => void;
}

const NavLinks: React.FC<INavLinks> = ({ isMobile = false, onNavigate }) => {
  const { pathname } = useRouter();

  return (
    <>
      {menuLinks.map((link) => {
        const isActive = link.route === pathname;
        return (
          <ChakraLink
            key={link.name}
            as={NextLink}
            href={link.route}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            display="flex"
            alignItems="center"
            px={isMobile ? 4 : 3}
            minH={isMobile ? "48px" : "36px"}
            rounded={isMobile ? "16px" : "full"}
            fontSize={isMobile ? "md" : "sm"}
            fontWeight={isActive ? "600" : "500"}
            color={isActive ? "accent.text" : "text.secondary"}
            bg={isActive ? "accent.subtle" : "transparent"}
            transition="background 0.2s ease, color 0.2s ease"
            _hover={{
              textDecoration: "none",
              color: "accent.text",
              bg: isActive ? "accent.subtle" : "nav.hover",
            }}
          >
            {link.name}
          </ChakraLink>
        );
      })}
    </>
  );
};

const glassSurface = {
  bg: "nav.bg",
  border: "1px solid",
  borderColor: "card.border",
  boxShadow: "nav",
  sx: {
    backdropFilter: "blur(24px) saturate(180%)",
    WebkitBackdropFilter: "blur(24px) saturate(180%)",
  },
};

const NavBar = () => {
  const { isOpen, onToggle, onClose } = useDisclosure();
  const navRef = React.useRef<HTMLDivElement>(null);
  const toggleRef = React.useRef<HTMLButtonElement>(null);

  useOutsideClick({ ref: navRef, handler: onClose, enabled: isOpen });

  React.useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      onClose();
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <Box
      as="header"
      position="sticky"
      top={3}
      zIndex={10}
      mt={3}
      mx="auto"
      w="100%"
      maxW="container.lg"
      px={4}
    >
      <Box ref={navRef} position="relative">
        <Flex
          {...glassSurface}
          h={16}
          pl={4}
          pr={3}
          alignItems="center"
          justifyContent="space-between"
          borderRadius="full"
        >
          <HStack spacing={{ base: 0, md: 6 }}>
            <ChakraLink
              as={NextLink}
              href="/"
              onClick={onClose}
              aria-label={`${siteConfig.author.name}, home`}
              display="flex"
              alignItems="center"
              gap={3}
              minH="44px"
              rounded="full"
              _hover={{ textDecoration: "none" }}
            >
              <ProfileImage size={36} />
              <Text as="span" fontWeight="700" display={{ md: "none" }}>
                {siteConfig.author.name}
              </Text>
            </ChakraLink>
            <HStack
              as="nav"
              aria-label="Main"
              spacing={1}
              display={{ base: "none", md: "flex" }}
            >
              <NavLinks />
            </HStack>
          </HStack>

          <HStack spacing={1}>
            <ColorModeSwitcher />
            <IconButton
              ref={toggleRef}
              display={{ base: "inline-flex", md: "none" }}
              boxSize="44px"
              variant="ghost"
              rounded="full"
              icon={
                isOpen ? <CloseIcon boxSize={3} /> : <HamburgerIcon boxSize={5} />
              }
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={onToggle}
              _hover={{ bg: "nav.hover" }}
            />
          </HStack>
        </Flex>

        {/* The menu is its own panel below the bar, so the bar keeps its pill
            shape and opening the menu does not push the page down. */}
        <Box
          {...glassSurface}
          id="mobile-menu"
          as="nav"
          aria-label="Mobile"
          className="menu-in"
          display={{ base: isOpen ? "block" : "none", md: "none" }}
          position="absolute"
          top="calc(100% + 8px)"
          left={0}
          right={0}
          p={2}
          borderRadius="24px"
          maxH="calc(100vh - 100px)"
          overflowY="auto"
        >
          <Stack spacing={1}>
            <NavLinks isMobile onNavigate={onClose} />
          </Stack>
        </Box>
      </Box>
    </Box>
  );
};

export default NavBar;
