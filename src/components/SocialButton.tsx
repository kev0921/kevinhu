import React from "react";
import { Link, Button } from "@chakra-ui/react";
import { Social } from "../types/social";

interface ISocialButton {
  social: Social;
}

const SocialButton: React.FC<ISocialButton> = ({ social }) => {
  return (
    <Button
      as={Link}
      href={social.href}
      isExternal
      variant="glass"
      h="44px"
      px={5}
      fontSize="sm"
      leftIcon={social.icon}
      _focusVisible={{ boxShadow: "outline" }}
    >
      {social.name}
    </Button>
  );
};

export default SocialButton;
