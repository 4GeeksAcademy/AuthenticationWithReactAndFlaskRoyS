import React, {useState, useEffect} from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const Private =()=> {
    const {store, dispatch}= useGlobalReducer()
    const [authenticated, setAuthenticated] = useState(null)
    const handle_private = async()=> {
           const response = await fetch(store.backendUrl+"/private", {
            method: "GET",
            headers: {
                "Content-Type":"application/json",
                'Authorization': 'Bearer ' + String(localStorage.getItem("token"))
            },
        });

        const data = await response.json()
        console.log(data)
        if(!response.ok){
            return
        }
        setAuthenticated(data.user)
        return data
    }
    useEffect(()=>{
        handle_private()
    },[])
    return (
        <div>
            {authenticated ? <h1>Welcome {authenticated.email}</h1>:<h1>You must be authenticated to view</h1>}
        </div>
    )
}
