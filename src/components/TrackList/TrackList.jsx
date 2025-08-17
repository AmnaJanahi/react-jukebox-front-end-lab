import axios from 'axios'
import { useEffect, useState } from 'react'
import { ClipLoader } from 'react-spinners'

import TrackDelete from './TrackDelete'
import NowPlaying from './NowPlaying'
import TrackForm from '../TrackForm/TrackForm'

const TrackList = () => {
  const [tracks, setTracks] = useState([])
  const [openId, setOpenId] = useState(null)
  const [editId, setEditId] = useState(null)

  const toggleDetails = (id) => {
    setOpenId(openId === id ? null : id)
  }

  const getAllTracks = async () => {
    try {
      const BASE_URL = `${import.meta.env.VITE_BACK_END_SERVER_URL}/tracks`
      const response = await axios.get(BASE_URL)
      setTracks(response.data)
    } catch (err) {
      console.log('Error fetching track:', err)
    }
  }

  useEffect(() => {
    getAllTracks()
  }, [])

  return (
    <>
      <ol>
        {tracks.length ? (
          tracks.map(track => (
            <div key={track._id} >
              <p>{track.title} by {track.artist}</p>

              <button onClick={() => toggleDetails(track._id)}>
                {openId === track._id ? 'Hide' : 'Play'}
              </button>

              <button
                
                onClick={() => setEditId(editId === track._id ? null : track._id)} 
              >
                {editId === track._id ? 'Cancel' : 'Edit'}                          
              </button>

              <TrackDelete TrackId={track._id} getAllTracks={getAllTracks} />

              {openId === track._id && <NowPlaying track={track} />}

              {editId === track._id && (                                           
                <TrackForm
                  trackToEdit={track}                                               
                  onSaved={(updated) => {                                            
                    setTracks(prev => prev.map(t => (t._id === updated._id ? updated : t)))
                    setEditId(null)
                  }}
                />
              )}
            </div>
          ))
        ) : (
          <ClipLoader color='#6996b7ff' />
        )}
      </ol>
    </>
  )
}

export default TrackList