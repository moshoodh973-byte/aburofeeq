import Navbar from "./components/navbar";
import Hero from "./hero";
import Category from "./category"
// import Feature from "./feature"
import Footer from "./components/footer";
export default function page(){
  return(
    <div>
        <Navbar/>
        <Hero/>
        <Category/>
        {/* <Feature/> */}
        <Footer/>
        </div>
        
  ) 
}