function App() {
  const movies = [
    {
      title: "Campus Nights",
      image:
        "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
    },
    {
      title: "Top Picks 2026",
      image:
        "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c",
    },
    {
      title: "My Favorite Show",
      image:
        "https://images.unsplash.com/photo-1513106580091-1d82408b8cd6",
    },
    {
      title: "Weekend Watch",
      image:
        "https://images.unsplash.com/photo-1478720568477-152d9b164e26",
    },
  ];

  return (
    <div style={{ background: "black", color: "white", minHeight: "100vh", padding: "20px" }}>
      <h1 style={{ color: "red" }}>SALME FLIX</h1>

      <h2 style={{ color: "white" }}>Trending Now</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
        {movies.map((movie) => (
          <div key={movie.title}>
            <img src={movie.image} style={{ width: "100%" }} />
            <p>{movie.title}</p>
          </div>
        ))}
      </div>

      <p style={{ marginTop: "20px", color: "gray" }}>
        Built by Salme Gebreyohanns using React
      </p>
    </div>
  );
}

export default App;
