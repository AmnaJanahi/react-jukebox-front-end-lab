import { useState } from "react"
import { create, updateTrack } from "../../services/trackService"

const TrackForm = ({ setFormIsShown, trackToEdit, onSaved }) => {
  const [formData, setFormData] = useState(
    trackToEdit
      ? { title: trackToEdit.title, artist: trackToEdit.artist, _id: trackToEdit._id }
      : { title: "", artist: "" }
  )
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmitting) return
    setIsSubmitting(true)

    try {
      if (trackToEdit) {
        
        const res = await updateTrack(formData._id, { title: formData.title, artist: formData.artist })
        if (res.status === 200) {
          onSaved?.(res.data)            
        }
      } else {
        
        const res = await create({ title: formData.title, artist: formData.artist })
        if (res.status === 201) {
          setFormIsShown?.(false)        
        }
      }
    } catch (err) {
      console.error("Save failed:", err)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <h2>{trackToEdit ? "Edit Track" : "Add a New Track"}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input id="title" name="title" value={formData.title} onChange={handleChange} />

        <label htmlFor="artist">Artist</label>
        <input id="artist" name="artist" value={formData.artist} onChange={handleChange} />

        <button type="submit" disabled={isSubmitting}>
          {trackToEdit ? (isSubmitting ? "Updating..." : "Update") : (isSubmitting ? "Submitting..." : "Submit")}
        </button>
      </form>
    </>
  )
}

export default TrackForm