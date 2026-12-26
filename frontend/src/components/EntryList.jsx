import {Plus} from 'lucide-react';

export default function EntryList({title,rows,empty,action,actionText,render}){
  return <>
    <div className="listhead">
      <div>
        <h2>{title}</h2>
        <p>Your personal progress log.</p>
      </div>
      <button className="btn" onClick={action}>
        <Plus size={16}/>{actionText}
      </button>
    </div>
    <div className="list">
      {rows.map(x=><div key={x._id}>{render(x)}</div>)}
      {!rows.length&&<p>{empty}</p>}
    </div>
  </>;
}
