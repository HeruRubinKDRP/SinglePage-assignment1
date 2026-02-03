import "./App.css";
import ProfileOnePager from "./views/ProfileView/ProfileOnePager";
import {HeruLogo} from "./components/Logo/Logo";
import ProgressiveImage from "./components/ProgressiveImage/ProgressiveImage";

export default function App() {
    return (
        <div className="App">
             <ProfileOnePager
              firstName="Heru"
              major="CompSci"
              homeTown="New York City"
              webDevYears={9}
              softwareDevYears={4}
              favoriteRestaurantName="Abe Japanese Restaurant"
              favoriteRestaurantUrl="https://www.yelp.com/biz/abe-japanese-food-carrollton?osq=abe"
              logo={<HeruLogo/>}
              reasonWhy="I wanted to take this class to strengthen my skills and fill any gaps I might have in my knowledge of React and single page web apps in general."
              portraitSrc={(
                  <ProgressiveImage
                      src={`${process.env.PUBLIC_URL}/photos/Heru_portrait.webp`}
                      alt="Portrait of Heru smiling"
                  />)}
              favoritePlaceImageSrc={(
                  <ProgressiveImage
                      src={`${process.env.PUBLIC_URL}/photos/nyc-1.webp`}
                      alt="photgraphic illustration of the New York City skyline"
                  />
              )}
            />
        </div>
    );
}
