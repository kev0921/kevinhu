/* eslint-disable import/no-anonymous-default-export */
import querystring from 'querystring';

const {
    NEXT_PUBLIC_SPOTIFY_CLIENT_ID: client_id,
    NEXT_PUBLIC_SPOTIFY_CLIENT_SECRET: client_secret,
    NEXT_PUBLIC_SPOTIFY_REFRESH_TOKEN: refresh_token,
} = process.env;

const basic = Buffer.from(`${client_id}:${client_secret}`).toString('base64');
const NOW_PLAYING_ENDPOINT = `https://api.spotify.com/v1/me/player/currently-playing`;
const TOKEN_ENDPOINT = `https://accounts.spotify.com/api/token`;

const getAccessToken = async () => {
    const response = await fetch(TOKEN_ENDPOINT, {
        method: 'POST',
        headers: {
            Authorization: `Basic ${basic}`,
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: querystring.stringify({
            grant_type: 'refresh_token',
            refresh_token,
        }),
    });

    return response.json();
};

const getNowPlaying = async () => {
    const { access_token } = await getAccessToken();

    return fetch(NOW_PLAYING_ENDPOINT, {
        method: 'GET', // Explicitly specify the method
        headers: {
            Authorization: `Bearer ${access_token}`,
            'Content-Type': 'application/json', // Add content type
            'Accept': 'application/json', // Specify accepted response type
        },
    });
};

export default async (_, res) => {
    // The widget is decorative, so any Spotify failure (missing credentials,
    // network error, no track such as during a podcast) means "not playing".
    try {
        const response = await getNowPlaying();

        if (response.status === 204 || response.status >= 400) {
            return res.status(200).json({ isPlaying: false });
        }

        const song = await response.json();
        if (!song.item) {
            return res.status(200).json({ isPlaying: false });
        }

        return res.status(200).json({
            album: song.item.album.name,
            albumImageUrl: song.item.album.images[0]?.url ?? null,
            artist: song.item.artists.map((_artist) => _artist.name).join(', '),
            isPlaying: song.is_playing,
            songUrl: song.item.external_urls.spotify,
            title: song.item.name,
        });
    } catch (error) {
        console.error('Spotify request failed:', error);
        return res.status(200).json({ isPlaying: false });
    }
};
