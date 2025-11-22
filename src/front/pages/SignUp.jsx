import React, {useState} from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";


export const SignUp = () => {
    const{store, dispatch} = useGlobalReducer()
    const[email, setEmail] = useState("")
    const[password, setPassword] = useState("")
    const handleSignUp = async ()=> {
        const response = await fetch(store.backendUrl+"/sign_up", {
            method: "POST", 
            headers: {
                "Content-Type":"application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        })
        const data = await response.json()
        console.log(data)
    }



    return (
    <div className="container">
        <div className="row d-flex justify-content align-items-center"></div>
        <div className="mb-3">
            <label for="exampleInputEmail1" className="form-label">Email address</label>
            <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp"
            onChange={(e)=> setEmail(e.target.value)} value={email}/>
                <div id="emailHelp" className="form-text">We'll never share your email with anyone else.</div>
        </div>
        <div className="mb-3">
            <label for="exampleInputPassword1" className="form-label">Password</label>
            <input type="password" className="form-control" id="exampleInputPassword1"
            onChange={(e)=> setPassword(e.target.value)} value={password}/>
        </div>
        {/* <div className="mb-3 form-check">
            <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
                <label className="form-check-label" for="exampleCheck1">Check me out</label>
        </div> */}
        <button onClick={()=> handleSignUp()} className="btn btn-primary">Submit</button>
    </div>
    )
}