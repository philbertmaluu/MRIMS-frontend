import {useDelete} from "../../common/hooks/use-delete.jsx";
import axios from "axios";
import {Button, message} from "antd";

function deleteTodo()
{
    return axios('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'DELETE',

    })
}
const SupportPage = () => {

 const {data, error, mutate, status } = useDelete(deleteTodo, {
     onSuccess: (data, variables,context) => {
         console.log(data, context, variables)
     },
     onError: (error, variables, context)=> {
         console.log(error, context, variables)
     },
     onMutate: (variables)=> {
         console.log(variables, 'from onMutate')

     },
 })

    if(data) message.info("There is data")
    if(error) message.error(error?.message)

    return (
        <div className="">
            <p>
                {
                    status === "pending" &&  message.info('deleting todo', 3)
                }
                {
                    status === "success" && message.info('todo successfully deleted')
                }
            </p>
            <Button onClick={mutate}>Delete Todo</Button>
        </div>
    );
};

export default SupportPage;