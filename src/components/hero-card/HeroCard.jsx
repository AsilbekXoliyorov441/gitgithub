function HeroCard(props){
  console.log(props);
  
  return (
    <div className="hero-card">
      <img width={"100%"} src="/images/image.png" alt="" />
      <h1>{props.name}</h1>
      <p>age: {props.age}</p>
    </div>
  );
}

export default HeroCard;