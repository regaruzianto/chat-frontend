import Chat from './Chat'
import { useParams } from 'react-router-dom'

function GroupDetail() {
    const token = localStorage.getItem("token");
    const {groupid} = useParams<{ groupid : string}>();

    
  return (
    <div>
        <h1>Group</h1>
        <Chat token={token} groupID={groupid}/>

    </div>
  )
}

export default GroupDetail