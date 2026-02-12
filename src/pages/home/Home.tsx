interface homeProps {
  titulo: String;
  texto: String;
}

function Home(props: homeProps) {
  return (
    <div>
      <h2>{props.titulo}</h2>
      <p>{props.texto}</p>
    </div>
  )
}

export default Home