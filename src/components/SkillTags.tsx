import React from "react";
import { BoxProps, Tag, Wrap, WrapItem } from "@chakra-ui/react";

interface ISkillTags extends BoxProps {
  skills: string[];
}

const SkillTags: React.FC<ISkillTags> = ({ skills, ...rest }) => (
  <Wrap spacing={1.5} {...rest}>
    {skills.map((skill) => (
      <WrapItem key={skill}>
        <Tag
          size="sm"
          px={3}
          py={1}
          borderRadius="full"
          bg="accent.subtle"
          color="accent.text"
          fontWeight="600"
          fontSize="xs"
        >
          {skill}
        </Tag>
      </WrapItem>
    ))}
  </Wrap>
);

export default SkillTags;
