import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import ImageAnalyzer from "@/pages/ImageAnalyzer";
import FakeVsReal from "@/pages/FakeVsReal";
import EmotionDetection from "@/pages/EmotionDetection";
import Psychology from "@/pages/Psychology";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="analyseur" element={<ImageAnalyzer />} />
          <Route path="vrai-ou-faux" element={<FakeVsReal />} />
          <Route path="emotions" element={<EmotionDetection />} />
          <Route path="psychologie" element={<Psychology />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
