import {usePostRequest} from "../../common/hooks/use-post.jsx";
import axios from "axios";
import {Button} from "antd";

const createTodo = ()=> {
    return axios('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        body: JSON.stringify({
            title: 'foo',
            body: 'bar',
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
}
const SupportPage = () => {
   const {data, error, status, mutate } = usePostRequest(createTodo, {
       onSuccess: (data, variables,context) => {
           console.log(data, context, variables)
       },
       onError: (error, variables, context)=> {
           console.log(error, context, variables)
       }
   })
    if(status === "error") return console.log(error?.message)
    if(status === "pending") return <div>Creating todo...</div>
    console.log(data)
    return (
        <div className="">
              <Button onClick={mutate}>Create Todo</Button>
        </div>
    );
};

export default SupportPage;