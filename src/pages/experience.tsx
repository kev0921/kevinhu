import React from "react";
import { Box, Container, VStack } from "@chakra-ui/react";
import { companies, educations } from "../constant";
import ExperienceItem from "../components/ExperienceItem";
import SlideIn from "../components/SlideIn";
import PageHeader from "../components/PageHeader";

function ExperiencePage() {
  return (
    <Container maxW="container.lg" my={{ base: 8, md: 12 }} px={{ base: 4, md: 6 }}>
      <PageHeader title="Experience" subtitle="My professional journey" />
      <VStack spacing={4} align="stretch">
        {companies.map((company, index) => (
          <SlideIn key={company.title} index={index}>
            <ExperienceItem item={company} />
          </SlideIn>
        ))}
      </VStack>

      <Box mt={{ base: 10, md: 14 }}>
        <PageHeader as="h2" title="Education" subtitle="Academic background" />
        <VStack spacing={4} align="stretch">
          {educations.map((education) => (
            <ExperienceItem
              key={education.title}
              item={education}
              headingLevel="h3"
            />
          ))}
        </VStack>
      </Box>
    </Container>
  );
}

export default ExperiencePage;
