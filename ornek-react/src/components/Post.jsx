// Bolum 1 — key component'a ulasmiyor.
// Asagidaki log'a dikkat: props.key UNDEFINED.
// id'ye ihtiyacin varsa props.item.id'den alacaksin.
export default function Post(props) {
  console.log("Post render → props.key:", props.id, "| item.id:", props.item.id);

  return (
    <div className="post" onClick={props.onClick}>
      <strong>{props.item.title}</strong> — id: {props.item.id}
    </div>
  );
}
