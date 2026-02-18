import { Routes, Route } from "react-router-dom";
import { Layout } from "../components/Layout";
import { FilmDetails } from "../components/pages/FilmDetails";

export const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<Layout />} />
      <Route path="/home" element={<h1>Home</h1>} />
      <Route path="/films/:id" element={<FilmDetails />} />
    </Routes>
  );
};