
import Aboutme from "./Components/Aboutme";
import Certificates from "./Components/Certificates";
import GetInTouch from "./Components/GetInTouch";
import Landpage from "./Components/Landpage";
import Projects from "./Components/Projects";
import TechnicalSkills from "./Components/TechnicalSkills";

const App = () => {
	
	return (
		<>
			<Landpage />
			<Aboutme  />
			<TechnicalSkills />
			<Certificates />
			<Projects />
			<GetInTouch />
		</>
	);
};

export default App;
