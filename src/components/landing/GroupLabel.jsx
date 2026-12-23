// The small line above a block of text: IN SHORT ——— THE DIRECT ANSWER. It has a file of its own, so
// a page that only needs the label does not also download the text of every service page (Blocks.jsx).
export default function GroupLabel({ children, note, id, as: Tag = 'h2' }) {
  return (
    <Tag className="group-label mono" id={id}>
      <b>{children}</b>
      <span className="rule" aria-hidden="true" />
      {note && <span>{note}</span>}
    </Tag>
  )
}
