import StarRating from "./StarRating";

function App() {
  return (
    <>
      <StarRating maxRating={10} />
      <StarRating defaultRating={3} messages={["Terrible", "Bad", "Okay", "Good", "Amazing"]} />
      <StarRating
        color="#4319fcff"
        maxRating={5}
        defaultRating={3}
        size={25}
        messages={["Terrible", "Bad", "Okay", "Good", "Amazing"]}
      />
    </>
  );
}

export default App;
