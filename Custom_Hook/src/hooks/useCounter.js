import{useState}from"react";
function useCounter()
{ const [count,setCount]=useState(0);
    let increment=()=>setCount(count+1);
    function decrement()
    {
        if(count>0)
        {
            setCount(count-1);
        }
        else
        {
            setCount(0);
        }
    }
    let reset=()=>setCount(0);
    return [count,increment,decrement,reset];






}
export default useCounter;