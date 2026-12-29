import { useParams } from "react-router-dom";
import About from './About.jsx'
import Info from "./Info.jsx"
function Home() {
  const { id } = useParams();

  return (
    <div>
      {id ? (
        <Info/>
      ) : (
      <About/>
      )}
    </div>
  );
}

export default Home;