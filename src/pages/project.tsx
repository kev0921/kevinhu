import React from "react";
import { Container, SimpleGrid } from "@chakra-ui/react";
import { sideProjects } from "../constant";
import { SideProjectCard } from "../components/SideProjectCard";
import SlideIn from "../components/SlideIn";
import PageHeader from "../components/PageHeader";

export default function ProjectPage() {
  return (
    <Container maxW="container.lg" my={{ base: 8, md: 12 }} px={{ base: 4, md: 6 }}>
      <PageHeader title="Projects" subtitle="Things I've built along the way" />
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
        {sideProjects.map((project, index) => (
          <SlideIn key={project.name} index={index}>
            <SideProjectCard project={project} priority={index < 2} />
          </SlideIn>
        ))}
      </SimpleGrid>
    </Container>
  );
}
