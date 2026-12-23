import React from "react";
import { Box, Image, LinkBox, LinkOverlay, Text } from "@chakra-ui/react";
import { SiSpotify } from "react-icons/si";
import GlassCard from "../GlassCard";
import { SpotifySong } from "../../types/spotify";

interface ISpotifySection {
  song?: SpotifySong;
}

const MusicWave = () => (
  <div className="music-wave" aria-hidden="true">
    {[0.2, 0.4, 0.1, 0.35, 0.25].map((delay, i) => (
      <div
        key={i}
        className="bar"
        style={
          {
            "--delay": `${delay}s`,
            "--duration": `${0.5 + (i % 3) * 0.1}s`,
          } as React.CSSProperties
        }
      />
    ))}
  </div>
);

const SpotifySection: React.FC<ISpotifySection> = ({ song }) => {
  const isPlaying = Boolean(song?.isPlaying);
  const icon = <SiSpotify size={28} color="#1ED760" aria-hidden="true" />;

  return (
    <LinkBox
      as={GlassCard}
      interactive={isPlaying}
      display="flex"
      alignItems="center"
      gap={4}
      p={4}
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        boxSize="56px"
        flexShrink={0}
        borderRadius="14px"
        overflow="hidden"
        bg="rgba(30, 215, 96, 0.1)"
      >
        {isPlaying ? (
          <Image
            src={song?.albumImageUrl}
            alt=""
            boxSize="100%"
            objectFit="cover"
            fallback={icon}
          />
        ) : (
          icon
        )}
      </Box>

      <Box flex={1} minW={0}>
        <Text fontSize="xs" fontWeight="600" color="text.muted">
          {isPlaying ? "Now playing on Spotify" : "Spotify"}
        </Text>
        {isPlaying ? (
          <>
            <LinkOverlay
              href={song?.songUrl}
              isExternal
              display="block"
              fontWeight="700"
              color="spotify.text"
              noOfLines={1}
              _focusVisible={{ outline: "none" }}
            >
              {song?.title}
            </LinkOverlay>
            <Text fontSize="sm" color="text.secondary" noOfLines={1}>
              {song?.artist}
            </Text>
          </>
        ) : (
          <Text fontWeight="600">Not listening right now</Text>
        )}
      </Box>

      {isPlaying && <MusicWave />}
    </LinkBox>
  );
};

export default SpotifySection;
