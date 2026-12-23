import React from "react";
import { Button, Container, Link, SimpleGrid, Text } from "@chakra-ui/react";
import { FiArrowUpRight } from "react-icons/fi";
import { githubUrl } from "../constant";
import getGithubRepos from "../constant/getGithubRepos";
import SlideIn from "../components/SlideIn";
import GithubCard from "../components/GithubCard";
import GlassCard from "../components/GlassCard";
import PageHeader from "../components/PageHeader";
import { GitRepo } from "../types/gitRepo";

interface IGithubPage {
  repos: GitRepo[] | null;
}

const GithubPage: React.FC<IGithubPage> = ({ repos }) => {
  return (
    <Container maxW="container.lg" my={{ base: 8, md: 12 }} px={{ base: 4, md: 6 }}>
      <PageHeader title="GitHub" subtitle="My top featured repositories" />

      {repos?.length ? (
        <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
          {repos.map((repo, index) => (
            <SlideIn key={repo.name} index={index}>
              <GithubCard gitRepo={repo} />
            </SlideIn>
          ))}
        </SimpleGrid>
      ) : (
        <GlassCard p={6}>
          <Text color="text.secondary">
            The repository list couldn&apos;t be loaded. You can still browse
            everything on my GitHub profile.
          </Text>
        </GlassCard>
      )}

      <Button
        as={Link}
        href={githubUrl}
        isExternal
        variant="glass"
        mt={6}
        h="44px"
        px={5}
        fontSize="sm"
        rightIcon={<FiArrowUpRight />}
      >
        View GitHub profile
      </Button>
    </Container>
  );
};

export async function getStaticProps() {
  const repos = await getGithubRepos(process.env.GITHUB_USERNAME || "");

  return {
    props: {
      repos: repos || null,
    },
  };
}

export default GithubPage;
