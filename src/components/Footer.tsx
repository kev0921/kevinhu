import React from "react";
import { Box, Flex, HStack, IconButton, Link, Text } from "@chakra-ui/react";
import { siteConfig } from "../constant";

const Footer = () => {
  // The embed script fills in the webring element, so it has to load after the
  // element exists. It must only be added once.
  React.useEffect(() => {
    const el = document.querySelector('div[data-webring="ca"]');
    if (!el || el.shadowRoot) return;
    const script = document.createElement("script");
    script.src = "https://webring.ca/embed.js";
    script.defer = true;
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return (
    <Flex
      as="footer"
      direction={{ base: "column-reverse", md: "row" }}
      align="center"
      justify="space-between"
      gap={4}
      w="100%"
      maxW="container.lg"
      mx="auto"
      px={{ base: 4, md: 6 }}
      pt={{ base: 8, md: 12 }}
      pb={8}
    >
      <Text fontSize="sm" color="text.muted">
        © {new Date().getFullYear()} {siteConfig.author.name}
      </Text>

      <Box
        data-webring="ca"
        data-member={siteConfig.webringMember}
        fontSize="sm"
      />

      <HStack spacing={1}>
        {siteConfig.author.accounts.map((account) => (
          <IconButton
            key={account.name}
            as={Link}
            href={account.url}
            isExternal={!account.url.startsWith("mailto:")}
            aria-label={account.name}
            icon={account.icon}
            colorScheme={account.type}
            variant="ghost"
            size="lg"
            isRound
          />
        ))}
      </HStack>
    </Flex>
  );
};

export default Footer;
