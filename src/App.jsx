import React from "react";
import HeaderBar from "./components/HeaderBar";
import ProfileCard from "./components/ProfileCard";

function App() {

  const name = "kiran";
  const email = "kiran592@gmail.com";
  const city = "Vizag";

  return (
    <div>
      <HeaderBar title="Customer Profile" />

      <ProfileCard
        name={name}
        email={email}
        city={city}
      />

    </div>
  );
}

export default App;