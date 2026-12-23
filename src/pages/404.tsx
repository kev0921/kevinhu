import React from "react";
import { Button, Container, Heading, Text } from "@chakra-ui/react";
import NextLink from "next/link";

const NotFoundPage = () => (
  <Container maxW="container.lg" py={{ base: 16, md: 24 }} textAlign="center">
    <Heading as="h1" fontSize={{ base: "28px", md: "36px" }} fontWeight="800">
      Page not found
    </Heading>
    <Text mt={3} mb={6} color="text.secondary">
      This page doesn&apos;t exist or has moved.
    </Text>
    <Button as={NextLink} href="/" variant="gradient" px={6}>
      Back to home
    </Button>
  </Container>
);

export default NotFoundPage;
