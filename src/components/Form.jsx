/*import React from 'react'
import Navbar from './Navbar'

function Form() {
  return (
  <>
      <Navbar/>
      <img src='src\assets\Footer Vector.png' style={{
          position:"fixed",
          transform:"translateX(-10%) translateY(50%)",
          zIndex:'-2'
        }}></img>
      <img src='src\assets\Footer Vector.png' style={{
        position:"fixed",
        transform:"translateX(200%) translateY(-20%) rotate(180deg)",
        zIndex:'-2'
        }}></img>

      <div style={{
        margin:"50px 0px",
        height:"100%",
        display:"flex",
        justifyContent:"space-evenly",
        alignItems:"center",
        overflow:"hidden"
      }}>

        <div>
            <p style={{width:"400px"
            }}>Whether you have an idea, a question, or simply want to explore how V can work together, V’re just a message away.<br/>Let’s catch up over coffee.<br/>Great stories always begin with a good conversation</p>
        </div>
        <div style={{
          height:"100%",
          display:"flex",
          flexDirection:"column",
          zIndex:'1',
          overflow:"hidden"
        }}>
            <h2 style={{
              textAlign:"center",
              marginBottom:"0px"
            }}>Join The Story</h2>
            <p style={{
              marginBottom:"80px",
              textAlign:"center"
            }}>Ready to bring your vision to life? Let’s talk.</p>
            <form style={{
              display:"flex",
              flexDirection:"column",
              gap:"30px",
              alignItems:"center",
              overflow:"hidden"
            }}>
              <input 
              placeholder='Your Name*'
              style={{
                width:"380px",
                height:"30px",
                border:"solid 1px rgba(0,0,0,0.123)",
                backgroundColor:"white",
                borderRadius:"4px",
                padding:"0px 9px"
              }}></input>
              <input
              placeholder='Your Email*'
              style={{
                padding:"0px 9px",
                width:"380px",
                height:"30px",
                border:"solid 1px rgba(0,0,0,0.123)",
                backgroundColor:"white",
                borderRadius:"4px",
              }}></input>
              <input
              placeholder='Your Email*'
              style={{
                padding:"0px 9px",
                width:"380px",
                height:"30px",
                border:"solid 1px rgba(0,0,0,0.123)",
                backgroundColor:"white",
                borderRadius:"4px",
              }}></input>
              <textarea rows={3} 
              placeholder='Your Message*'
              style={{
                width:"380px",
                padding:"0px 9px",
                border:"solid 1px rgba(0,0,0,0.123)",
                backgroundColor:"white",
                borderRadius:"4px",
              }}></textarea>
              <button style={{
                width:"80px",
                height:"30px",
                border:"none",
                backgroundColor:"#F15D2B",
                borderRadius:"15px",
                color:"white"
              }}>Submit</button>
            </form>

            <div style={{display:"flex", gap:"30px",alignItems:"center",marginTop:'30px',justifyContent:"center"}}>
              <p style={{color:"#F15D2B",fontSize:"14px"}}>vernita@varnanfilms.co.in</p>
              <div style={{width:"2px", height:"20px",backgroundColor:"#F15D2B"}}/>
              <p style={{color:"#F15D2B",fontSize:"14px"}}>+91 98736 84567</p>
            </div>
        </div>
      </div>
  </>
  )
}

export default Form */
import React, { useState } from 'react'
import Navbar from './Navbar'

const API_URL = "https://vernanbackend.ezlab.in/api/contact-us/";

function Form() {

  // form state
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.name || !form.email || !form.phone || !form.message) {
      return setError("All fields are required.");
    }

    try {
      setLoading(true);
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.detail || data?.message || "Something went wrong");
      }

      setSuccess("✅ Message sent successfully!");
      setForm({ name: "", email: "", phone: "", message: "" });

    } catch (err) {
      setError(err.message || "Failed to submit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <img src='src/assets/Footer Vector.png' style={{
        position: "fixed",
        transform: "translateX(-10%) translateY(50%)",
        zIndex: '-2'
      }} />

      <img src='src/assets/Footer Vector.png' style={{
        position: "fixed",
        transform: "translateX(200%) translateY(-20%) rotate(180deg)",
        zIndex: '-2'
      }} />

      <div style={{
        margin: "50px 0px",
        height: "100%",
        display: "flex",
        justifyContent: "space-evenly",
        alignItems: "center",
        overflow: "hidden"
      }}>

        <div>
          <p style={{ width: "400px" }}>
            Whether you have an idea, a question, or simply want to explore how V can work together,
            V’re just a message away.<br />Let’s catch up over coffee.
            <br />Great stories always begin with a good conversation
          </p>
        </div>

        <div style={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          zIndex: '1',
          overflow: "hidden"
        }}>

          <h2 style={{ textAlign: "center", marginBottom: "0px" }}>Join The Story</h2>
          <p style={{ marginBottom: "80px", textAlign: "center" }}>Ready to bring your vision to life? Let’s talk.</p>

          <form 
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "30px",
              alignItems: "center",
              overflow: "hidden"
            }}>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder='Your Name*'
              style={inputStyle}
            />

            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder='Your Email*'
              style={inputStyle}
            />

            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder='Your Phone*'
              style={inputStyle}
            />

            <textarea
              name="message"
              rows={3}
              value={form.message}
              onChange={handleChange}
              placeholder='Your Message*'
              style={{ ...inputStyle, height: "80px" }}
            />

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "80px",
                height: "30px",
                border: "none",
                backgroundColor: "#F15D2B",
                borderRadius: "15px",
                color: "white",
                cursor: "pointer"
              }}>
              {loading ? "Sending..." : "Submit"}
            </button>

          </form>

          {/* ✅ Feedback Messages */}
          {error && <p style={{ color: "red", textAlign: "center", marginTop: "10px" }}>❌ {error}</p>}
          {success && <p style={{ color: "green", textAlign: "center", marginTop: "10px" }}>{success}</p>}

          <div style={{ display: "flex", gap: "30px", alignItems: "center", marginTop: '30px', justifyContent: "center" }}>
            <p style={{ color: "#F15D2B", fontSize: "14px" }}>vernita@varnanfilms.co.in</p>
            <div style={{ width: "2px", height: "20px", backgroundColor: "#F15D2B" }} />
            <p style={{ color: "#F15D2B", fontSize: "14px" }}>+91 98736 84567</p>
          </div>
        </div>
      </div>
    </>
  )
}

const inputStyle = {
  width: "380px",
  height: "30px",
  border: "solid 1px rgba(0,0,0,0.123)",
  backgroundColor: "white",
  borderRadius: "4px",
  padding: "0px 9px"
};

export default Form;
