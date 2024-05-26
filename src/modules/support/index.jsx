import {usePostRequest} from "../../common/hooks/use-post.jsx";
import axios from "axios";
import {Button, message} from "antd";
import {useState} from "react";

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
    const [newData, setNewData] = useState([
        {
            id: 1,
            title: 'foo'
        }
    ]);
   const {data, error, status, mutate } = usePostRequest(createTodo, {
       onSuccess: (data, variables,context) => {
           console.log(data, context, variables)
       },
       onError: (error, variables, context)=> {
           console.log(error, context, variables)
       },
       onMutate: (variables)=> {
           console.log(variables, 'from onMutate')
           setNewData([...newData, {
               id: 2,
               title: 'bar'
           }]);
       }
   })

    return (
        <div className="">
            {
                status === "pending" &&  message.info('creating todo', 6000)
            }
            {
                status === "error" &&  message.error(error.message, 6000)
            }
            {
                newData.map(item => <div key={item.id}>{item.title}</div>)
            }
              <Button onClick={mutate}>Create Todo</Button>
        </div>
    );
};

export default SupportPage;