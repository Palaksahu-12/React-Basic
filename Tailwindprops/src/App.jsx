import './App.css'
import Card from './components/Card'

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black-200 p-6 ">
      <Card username = 'Sunset' />
      <Card username = 'The Coldest Sunset'/>
    </div>
  );
}

export default App

