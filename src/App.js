import "./App.css";
import AboutStory from "./pages/AboutStory";
import RestaurantHero from "./pages/hero";
import InteractiveMenu from "./pages/InteractiveMenu";
import ChefSpecials from "./pages/ChefSpecials";
import FoodieReviews from "./pages/FoodieReviews";
import TableReservation from "./pages/TableReservation";
import Navbar from "./component/Navbar";
import RestaurantFooter from "./component/RestaurantFooter";
function App() {
  return (
    <>
      <Navbar />
      <RestaurantHero />
      <AboutStory />
      <InteractiveMenu />
      <ChefSpecials />
      <FoodieReviews />
      <TableReservation />
      <RestaurantFooter/>
    </>
  );
}

export default App;
