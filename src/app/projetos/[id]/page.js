import { useParams } from "next/navigation";

export default function Projeto() {
  const params = useParams();
  const { id } = params;

  return (
    <div>
      <h1>Projeto {id}</h1>
      <p>Página de projeto em branco</p>
    </div>
  )
}
