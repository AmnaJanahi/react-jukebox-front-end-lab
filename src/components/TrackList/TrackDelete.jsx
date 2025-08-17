import React from 'react'
import { deleteTrack } from '../../services/trackService'


const TrackDelete = ({TrackId, getAllTracks}) => {
  console.log(TrackId)

    const handleDelete = async() => {
      await deleteTrack(TrackId)
      getAllTracks()
    }

  return (
    <div>
      <button onClick={handleDelete}>Delete</button>
    </div>
  )
}

export default TrackDelete
