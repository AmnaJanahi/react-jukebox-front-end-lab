import { trackDetails } from '../../services/trackService'

const NowPlaying = ({track}) => {
    if (!track) 
        return null
    return (
    <>
        <h2>Now Playing</h2>
        <p>Track name:{track.title}</p>
        <p>Artist Name:{track.artist}</p>
        
        
    </>
)
}

export default NowPlaying