import { Outlet } from 'react-router-dom';
import './App.css';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import AdaptiveInfo from './components/AdaptiveInfo/AdaptiveInfo';
function App() {
    return (<>
    <Header />
    <Outlet />
    <Footer />
    <AdaptiveInfo />
    </>);
}
export default App;
