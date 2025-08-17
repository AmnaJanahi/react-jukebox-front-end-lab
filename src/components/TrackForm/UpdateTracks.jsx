import { updateTrack } from "../../services/trackService"

const UpdateForm = ({trackId , getAllTracks}) => {
    console.log(trackId)

    const handelUpdate = async() => {
        await updateTrack (trackId) 
        getAllTracks()
    }

    return(
        <button onClick={handelUpdate}>Update</button>
    )

}
export default UpdateForm