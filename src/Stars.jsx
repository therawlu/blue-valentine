function Stars() {
  const stars = Array.from({ length: 80 });

  return (
    <div style={styles.container}>
      {stars.map((_, i) => (
        <span
          key={i}
          style={{
            ...styles.star,
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
            opacity: Math.random(),
          }}
        />
      ))}
    </div>
  );
}

const styles = {
  container: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    overflow: "hidden",
    zIndex: 0,
  },
  star: {
    position: "absolute",
    width: "2px",
    height: "2px",
    backgroundColor: "white",
    borderRadius: "50%",
  },
};

export default Stars;
