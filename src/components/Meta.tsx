import Head from "next/head";
import { useRouter } from "next/router";
import React from "react";
import { menuLinks, siteConfig } from "../constant";

type IMeta = {
  title?: string;
  description?: string;
  image?: string;
};

const Meta: React.FC<IMeta> = ({
  title,
  description = siteConfig.description,
  image = `${siteConfig.url}${siteConfig.author.avatar}`,
}) => {
  const { pathname } = useRouter();
  const { name } = siteConfig.author;

  let pageTitle = `${name} | Software Engineer`;
  if (title) {
    pageTitle = `${title} | ${name}`;
  } else if (pathname === "/404") {
    pageTitle = `Page not found | ${name}`;
  } else if (pathname !== "/") {
    const page = menuLinks.find((link) => link.route === pathname);
    pageTitle = page ? `${page.name} | ${name}` : name;
  }

  const url = `${siteConfig.url}${pathname === "/" ? "" : pathname}`;

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <meta name="description" content={description} key="description" />
      <meta property="og:type" content="website" key="og:type" />
      <meta property="og:url" content={url} key="og:url" />
      <meta property="og:title" content={pageTitle} key="og:title" />
      <meta property="og:description" content={description} key="og:description" />
      <meta property="og:image" content={image} key="og:image" />
      <meta property="og:site_name" content={name} key="og:site_name" />
      <meta name="twitter:card" content="summary" key="twitter:card" />
    </Head>
  );
};

export default Meta;
