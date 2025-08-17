import axios from 'axios'
import { useEffect, useState } from 'react'

import TrackList from './components/TrackList/TrackList'
import TrackForm from './components/TrackForm/TrackForm';


const App = () => {

  const [formIsShown, setFormIsShown] = useState(false)
  

  const handleShowFormClick = () => {
    console.log('show form button is clicked')
    setFormIsShown(true)
  }

  return (
    <>
      <h1>Track List</h1>;
      <button onClick={handleShowFormClick}>Add New Track</button>
      {
        formIsShown
        ?
        <TrackForm setFormIsShown={setFormIsShown}/>
        :
        <TrackList/>

      }

      </>
)









};

export default App;