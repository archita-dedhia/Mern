import { useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

function Contact() {
  
  let [name, setName] = useState("");
  let [phone, setPhone] = useState("");
  let [doubt, setDoubt] = useState("");
  let [msg, setMsg] = useState("");

  let handleName = (event) => {
    setName(event.target.value);
  }
    let handlePhone = (event) => {
    setPhone(event.target.value);
  }
    let handleDoubt = (event) => {
    setDoubt(event.target.value);
  }
 
  let handleSubmit =(event) =>
  {
    event.preventDefault();
    let Data = { name , phone , doubt};
    emailjs.send("service_123","template_123",Data,"qI4_4hkBCpzHNAiwm")
    .then((res)=>{
        setMsg("sent successfully");
        setName("");
        setPhone("");
        setDoubt("");
        setTimeout(()=>{setMsg("");},2000);
    })
    .catch((err)=>alert(err))
}

  return (
    <div className="dark-container">
      <h1>Submission</h1>
      <form onSubmit = {()=>handleSubmit(event)} className="doubt-form">
        <input
          type="text"
          placeholder="Enter your name"
          onChange={()=>handleName(event)}
          className="input-field"
          value={name}
        />
        <input
          type="number"
          placeholder="Enter your phone number"
          onChange={()=>handlePhone(event)}
          className="input-field"
          value = {phone}
        />
        <textarea
          placeholder="Enter your query"
          rows="3"
          onChange={()=>handleDoubt(event)}
          className="textarea-field"
          value = {doubt}
        />
        <button type="submit" className="submit-btn">Submit</button>
      </form>
      <h2 className="msg">{msg}</h2>
    </div>
  );
}

export default Contact;