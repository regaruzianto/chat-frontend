import { useEffect, useState } from 'react';
import { getGroups } from './groupAPI';
import { useNavigate } from 'react-router-dom';

interface GroupInterface {
    name : string,
    groupID : string,
    ownerID : string
}
function GroupList() {
    const [groups, setGroups] = useState<GroupInterface[]>([]);
    const navigate = useNavigate()
    
  useEffect(() => {
    const getListGroup = async () => {
      try {
        const res = await getGroups();
        setGroups(res.data);
        console.log("res.data",res.data);


      } catch (error) {
        console.error("Failed to fetch groups", error);
      }
    };

    getListGroup();
  }, []);


  return (
    <div>
        <h1>Group Listt</h1>
        {groups.map((item) => (<div key={item.groupID} onClick={() => navigate(`/group/${item.groupID}`)}> {item.name} </div>))}
        
    </div>
  )
}


export default GroupList