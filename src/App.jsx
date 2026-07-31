import { Routes, Route } from "react-router-dom";
import Login from "./Login";
import Register from "./Register";
import Fileupload from "./components/Fileupload";
import Chat from "./components/Chat";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Register />} />
      <Route path="/fileupload" element={<Fileupload />} />
      <Route path="/chat" element={<Chat />} />
    </Routes>
  );
}

export default App;
