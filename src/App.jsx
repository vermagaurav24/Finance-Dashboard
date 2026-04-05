import { useAppContext } from "./context/AppContext";
import DashboardPage from "./pages/DashboardPage";
import Navbar from "./components/Common/Navbar";

function App() {
  const { darkMode } = useAppContext();

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-all duration-300">
        
        {/* Navbar added here */}
        <Navbar />

        {/* Main Content */}
        <div className="max-w-6xl mx-auto">
          <DashboardPage />
        </div>

      </div>
    </div>
  );
}

export default App;