 const post = document.getElementById("postBtn")
 const put = document.getElementById("putBtn")
 const get = document.getElementById("getBtn")
 const del = document.getElementById("delBtn")

 post.addEventListener("click",()=>{
    axios.post("https://crudcrud.com/api/e33c4dae5f184163b73f8195e7afc6df/toDo",{
        title:"Join Gym",
        completed: "False"
    })
    .then((res)=>{console.log(res)})
    .catch((err)=>{console.log(err)})
})

 put.addEventListener("click",()=>{
    axios.put("https://crudcrud.com/api/e33c4dae5f184163b73f8195e7afc6df/toDo/68f6f8cd7037b603e8a5abd7",{
        title:"Meet Doctor",
        completed: "False"
    })
 })


 get.addEventListener("click",()=>{
        axios.get("https://crudcrud.com/api/e33c4dae5f184163b73f8195e7afc6df/toDo/68f6fb677037b603e8a5abdg") 
        .then(res=>console.log(res))
        .catch(err=>console.log(err))
 })


 del.addEventListener("click",()=>{ 
     axios.delete("https://crudcrud.com/api/e33c4dae5f184163b73f8195e7afc6df/toDo/68f6fb677037b603e8a5abde") 
        .then(res=>console.log(res))
        .catch(err=>console.log(err))
 })

