import * as React from "react";
import { useColorMode, IconButton, Tooltip } from "@chakra-ui/react";
import { FaMoon, FaSun } from "react-icons/fa";

export const ColorModeSwitcher = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  const next = colorMode === "dark" ? "light" : "dark";

  return (
    <Tooltip label={`${next === "dark" ? "Dark" : "Light"} mode`}>
      <IconButton
        boxSize="44px"
        fontSize="md"
        variant="ghost"
        rounded="full"
        onClick={toggleColorMode}
        icon={next === "dark" ? <FaMoon /> : <FaSun />}
        aria-label={`Switch to ${next} mode`}
        _hover={{ bg: "nav.hover" }}
      />
    </Tooltip>
  );
};
