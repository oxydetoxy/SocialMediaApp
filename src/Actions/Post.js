import axios from "axios";

export const likePost = (id)=>async (dispatch)=>{
    try {
        dispatch({
            type:"likeRequest"
        })
     const {data}=  await axios.post(`http://localhost:3000/api/v1/posts/${id}`, null, {
  withCredentials: true
});


        dispatch({
            type:"likeSuccess",
            payload:data.message, 
        })
        
    } catch (error) {
        
        dispatch({
            type:"likeFailure",
            payload:error.message.data.message
        })
    }
}