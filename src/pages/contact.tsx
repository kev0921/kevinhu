import React, { useRef, useState } from "react";
import {
  Button,
  Container,
  FormControl,
  FormLabel,
  Input,
  Link,
  Text,
  Textarea,
  VStack,
  useToast,
} from "@chakra-ui/react";
import emailjs from "emailjs-com";
import { BiSend } from "react-icons/bi";
import ErrorMessage from "../components/ErrorMessage";
import SlideIn from "../components/SlideIn";
import GlassCard from "../components/GlassCard";
import PageHeader from "../components/PageHeader";
import { siteConfig } from "../constant";

interface IContactPage {
  emailjsServiceId: string | null;
  emailjsUserId: string | null;
  templateId: string | null;
}

const fieldStyles = {
  bg: "input.bg",
  border: "1px solid",
  borderColor: "input.border",
  borderRadius: "16px",
  fontSize: "md",
  _placeholder: { color: "text.muted" },
  _hover: { borderColor: "accent.border" },
  _focusVisible: { borderColor: "accent.text", boxShadow: "outline" },
};

const labelStyles = {
  fontSize: "sm",
  fontWeight: "600",
  color: "text.secondary",
};

const ContactPage: React.FC<IContactPage> = ({
  emailjsServiceId,
  emailjsUserId,
  templateId,
}) => {
  const toast = useToast();
  const form = useRef<HTMLFormElement | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { email } = siteConfig.author;

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.current) return;
    setError("");
    setIsLoading(true);

    try {
      if (!emailjsServiceId || !templateId || !emailjsUserId) {
        throw new Error("EmailJS is not configured");
      }
      await emailjs.sendForm(
        emailjsServiceId,
        templateId,
        form.current,
        emailjsUserId
      );
      form.current.reset();
      toast({
        title: "Message sent",
        description: "Thanks for reaching out! I'll reply as soon as I can.",
        status: "success",
        duration: 9000,
        isClosable: true,
      });
    } catch (err) {
      // Keep what they typed so they can retry or copy it into an email.
      console.error("Contact form failed:", err);
      setError(
        `Your message couldn't be sent. It's still here, so you can try again or email me at ${email}.`
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxW="container.md" my={{ base: 8, md: 12 }} px={{ base: 4, md: 6 }}>
      <PageHeader
        title="Get in Touch"
        subtitle="Have a question or want to work together? Drop me a message!"
      />
      <SlideIn index={1}>
        <GlassCard p={{ base: 5, md: 8 }}>
          <form ref={form} onSubmit={sendEmail}>
            <VStack spacing={5} align="stretch">
              <FormControl isRequired>
                <FormLabel {...labelStyles}>Name</FormLabel>
                <Input
                  name="user_name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  size="lg"
                  {...fieldStyles}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel {...labelStyles}>Email</FormLabel>
                <Input
                  name="user_email"
                  type="email"
                  autoComplete="email"
                  placeholder="your@email.com"
                  size="lg"
                  {...fieldStyles}
                />
              </FormControl>

              <FormControl isRequired>
                <FormLabel {...labelStyles}>Message</FormLabel>
                <Textarea
                  name="message"
                  placeholder="Type your message..."
                  size="lg"
                  rows={5}
                  {...fieldStyles}
                />
              </FormControl>

              {error && <ErrorMessage message={error} />}

              <Button
                type="submit"
                variant="gradient"
                size="lg"
                fontSize="md"
                isLoading={isLoading}
                loadingText="Sending..."
                leftIcon={<BiSend />}
              >
                Send Message
              </Button>
            </VStack>
          </form>

          <Text mt={5} fontSize="sm" color="text.muted" textAlign="center">
            Prefer email?{" "}
            <Link
              href={`mailto:${email}`}
              color="accent.text"
              textDecoration="underline"
            >
              {email}
            </Link>
          </Text>
        </GlassCard>
      </SlideIn>
    </Container>
  );
};

export default ContactPage;

export async function getStaticProps() {
  // Next.js can't serialise `undefined`, so a missing variable must become null
  // or the whole build fails.
  return {
    props: {
      emailjsServiceId: process.env.EMAILJS_SERVICE_ID ?? null,
      emailjsUserId: process.env.EMAILJS_USER_ID ?? null,
      templateId: process.env.EMAILJS_TEMPLATE_ID ?? null,
    },
  };
}
