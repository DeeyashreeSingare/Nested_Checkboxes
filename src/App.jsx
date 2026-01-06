import {Children, useState} from 'react'
import './App.css'
import CheckBoxData from "./assets/data.json";
function Checkbox({data,checked,setChecked}){
    const changeHandler = (isChecked,node) => {
        setChecked((prevChecked)=>{
            const newState={...prevChecked,[node.id]:isChecked};
            const updateChildren=(node)=> {
                node.children?.forEach((child) => {
                    newState[child.id] = isChecked;
                    if(child.children){
                       updateChildren(child);
                    }
                })
            }
            updateChildren(node);

            const updateParent=(node)=> {
                if(!node.children) {
                    return newState[node.id] || false;
                }
                let allChildrenChecked=node.children.every((child)=>updateParent(child))
                newState[node.id] = allChildrenChecked;
                return allChildrenChecked;
            }
            CheckBoxData.forEach(node => updateParent(node));

            return newState;
        })
    }

    return (
        <>
            {data.map((node) => (
                <div key={node.id} className="pl-10">
                    <input type={"checkbox"} checked={checked[node.id] || false} onChange={(e)=>changeHandler(e.target.checked,node)}/>
                    <span className="pl-1">{node.label}</span>
                    {node.children && <Checkbox data={node.children} checked={checked} setChecked={setChecked}></Checkbox>}
                </div>

            ))}
        </>
    )
}
function App() {
    const [checked, setChecked] = useState({})
  return (
    <Checkbox data={CheckBoxData} checked={checked} setChecked={setChecked}></Checkbox>
  )
}

export default App
