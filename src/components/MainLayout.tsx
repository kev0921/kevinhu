import React from "react";
import { Box, Flex, Link } from "@chakra-ui/react";
import NavBar from "./NavBar";
import Footer from "./Footer";

interface IMainLayout {
  children: React.ReactNode;
}

const MainLayout: React.FC<IMainLayout> = ({ children }) => {
  return (
    // No `overflow: hidden` here: it would stop the navbar from being sticky.
    <Box position="relative">
      <Link
        href="#main-content"
        position="fixed"
        top={3}
        left={3}
        zIndex={20}
        px={4}
        py={2}
        rounded="full"
        bg="page.bg"
        color="accent.text"
        fontWeight="600"
        transform="translateY(-200%)"
        _focusVisible={{ transform: "none", boxShadow: "outline" }}
      >
        Skip to content
      </Link>

      {/* ── Animated Mesh Gradient Background ── */}
      <div className="bg-blob bg-blob-1" aria-hidden="true" />
      <div className="bg-blob bg-blob-2" aria-hidden="true" />
      <div className="bg-blob bg-blob-3" aria-hidden="true" />

      {/* ── Content Layer ── */}
      <Flex
        position="relative"
        zIndex={1}
        direction="column"
        minH="100vh"
        sx={{ "@supports (min-height: 100dvh)": { minHeight: "100dvh" } }}
      >
        <NavBar />
        <Box as="main" id="main-content" tabIndex={-1} flex="1" outline="none">
          {children}
        </Box>
        <Footer />
      </Flex>
    </Box>
  );
};

export default MainLayout;
