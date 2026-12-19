import Navbar from '../../components/navigation/Navbar';
import Footer from '../../components/navigation/Footer';
import {Hero,HowItWorks,Categories,PriceMatch,Deals,Shops,Promotions} from '../../features/home/HomeSections';
export default function HomePage(){return <><Navbar/><main><div className="wrap"><Hero/><HowItWorks/><Categories/></div><PriceMatch/><div className="wrap"><Deals/><Shops/><Promotions/></div></main><Footer/></>}
