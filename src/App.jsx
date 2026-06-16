import { Routes, Route, Link } from "react-router-dom";
import Home from "./components/home";
import Form from "./components/form";
import FormHandleing from "./components/formHandleing";

const App = () => {
  return (
    <>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/form">Form</Link> |{" "}
        <Link to="/form-handleing">Form Handleing</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/form" element={<Form />} />
        <Route path="/form-handleing" element={<FormHandleing />} />
      </Routes>
    </>
  );
};

export default App;