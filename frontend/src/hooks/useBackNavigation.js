import { useNavigate } from "react-router-dom";

export default function useBackNavigation() {
  const navigate = useNavigate();
  return () => navigate(-1);
}
