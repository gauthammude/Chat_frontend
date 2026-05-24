import { useEffect, useRef, useState } from "react"
import API from "../services/api"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import "../style/Chat.css"
function Chat() {
    const { logout } =useContext(AuthContext)
    const handleLogout = () => {

  logout()

  navigate("/")
}
  const [typingUser, setTypingUser] =
  useState("")

  const navigate = useNavigate()
  const [message, setMessage] = useState("")
  const [messages, setMessages] = useState([])
  const [onlineUsers, setOnlineUsers] = useState([])
  const [username, setUsername] = useState("")

  const websocket = useRef(null)
  const messagesEndRef = useRef(null)

  useEffect(() => {

    const name = prompt("Enter your username")

    setUsername(name)

    const fetchMessages = async () => {

      try {

        const response = await API.get("/messages")

        const formattedMessages =
          response.data.map((msg) => ({
            type: "message",
            username: msg.username,
            message: msg.content
          }))

        setMessages(formattedMessages)

      } catch (error) {
        console.log(error)
      }
    }

    fetchMessages()

    websocket.current = new WebSocket(
      `ws://127.0.0.1:8000/ws/chat/${name}`
    )

    websocket.current.onmessage = (event) => {

      const data = JSON.parse(event.data)
      if (data.type === "typing") {

  if (data.username !== username) {

    setTypingUser(
      `${data.username} is typing...`
    )

    setTimeout(() => {
      setTypingUser("")
    }, 1000)
  }
}

      if (data.type === "message") {

        setMessages((prev) => [
          ...prev,
          data
        ])
      }

      if (data.type === "users") {

        setOnlineUsers(data.users)
      }
    }

    return () => {
      websocket.current.close()
    }

  }, [])

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    })

  }, [messages])

  const sendMessage = () => {

  if (message.trim() === "") return

  websocket.current.send(
    JSON.stringify({
      type: "message",
      username,
      message
    })
  )

  setMessage("")
}
  return (

    <div className="h-screen bg-gray-100 flex">

      <div className="w-1/4 bg-white shadow-lg p-5">

        <h2 className="text-2xl font-bold mb-5">
          Online Users
        </h2>

        <div className="space-y-3">

          {onlineUsers.map((user, index) => (

            <div
              key={index}
              className="bg-gray-100 p-3 rounded-lg"
            >

              <span className="online-dot"></span>
{user}

            </div>

          ))}

        </div>

      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-center">

  <h1 className="text-2xl font-bold">
    Realtime Chat
  </h1>

  <button
    onClick={handleLogout}
    className="bg-red-500 px-4 py-2 rounded-lg"
  >

    Logout

  </button>

</div>
        

        <div className="flex-1 overflow-y-auto p-5 space-y-4">

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`max-w-md p-4 rounded-xl shadow
              ${
                msg.username === username
                  ? "bg-blue-500 text-white ml-auto"
                  : "bg-white"
              }`}
            >

              <div className="font-bold mb-1">
                {msg.username}
              </div>

              <div>
                {msg.message}
              </div>

            </div>

          ))}

          <div ref={messagesEndRef}></div>

        </div>

        <div className="px-5 py-2 text-gray-500 italic h-8">

  {typingUser}

</div>

<div className="p-4 bg-white flex gap-3 shadow-inner">

<input
  type="text"
  placeholder="Type message..."
  value={message}
  onChange={(e) =>
    setMessage(e.target.value)
  }

  onKeyDown={(e) => {

    if (e.key === "Enter") {
      sendMessage()
      return
    }

    if (
      websocket.current &&
      websocket.current.readyState === WebSocket.OPEN
    ) {

      websocket.current.send(
        JSON.stringify({
          type: "typing",
          username
        })
      )
    }
  }}

  className="flex-1 border rounded-lg p-3 outline-none"
/>

          <button
            onClick={sendMessage}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >

            Send

          </button>

        </div>

      </div>

    </div>
  )
}

export default Chat