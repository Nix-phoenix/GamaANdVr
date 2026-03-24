import Header from './components/Header/Header';
import Navigation from './components/Navigation/Navigation';
import VRHeadsetDashboard from './components/VRHeadset/VRHeadsetDashboard';


function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950">
      <Header />
      <Navigation />
      <VRHeadsetDashboard />
    </div>
  );
}

export default App;
