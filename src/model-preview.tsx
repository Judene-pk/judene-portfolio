import { createRoot } from "react-dom/client";
import ModelPreview from "./components/three/ModelPreview";

const root = document.getElementById("root");

if (!root) {
  throw new Error("Preview root not found.");
}

createRoot(root).render(<ModelPreview />);
