import Question from "../components/Question";
import Choice from "../components/Choice";

function Quiz() {
  
  return (
    <main style={{ padding: 16 }}>
      <Question text="Exemple : Quelle est la capitale de la France ?" />
      <Choice label="Paris" />
      <Choice label="Londres" />
      <Choice label="Berlin" />
      <Choice label="Rome" />
    </main>
  );
}
export default Quiz;
