import { useState, useEffect } from "react";
import API from "../api";

function StudentForm({ selected, refresh }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    course: "",
    email: ""
  });

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form.id) {
      await API.put(`students/${form.id}/`, form);
    } else {
      await API.post("students/", form);
    }

    setForm({ name: "", age: "", course: "", email: "" });
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
      <input name="age" value={form.age} onChange={handleChange} placeholder="Age" />
      <input name="course" value={form.course} onChange={handleChange} placeholder="Course" />
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <button type="submit">Save</button>
    </form>
  );
}

export default StudentForm;