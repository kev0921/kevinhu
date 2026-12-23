export type GitRepo = {
  name: string,
  description: string | null,
  language: string | null,
  url: string,
  stargazers_count: number,
  forks_count: number,
  html_url: string,
  clone_url: string;
}