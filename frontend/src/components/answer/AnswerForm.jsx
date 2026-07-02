import { useState } from "react";
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import toast from "react-hot-toast";
import { postAnswer } from "@/services/answerApi";

function AnswerForm({ questionId, onPosted }) {
    const [body, setBody] = useState("");

    const submitHandler = async (event) => {
        event.preventDefault();

        try {
            const response = await postAnswer({ body }, questionId);
            toast.success(response.data.message);
            setBody("");
            onPosted(response.data.savedAnswer);
        }
        catch (error) {
            toast.error(error?.response?.data?.message || "Could not post answer");
        }
    }

    return (
        <form onSubmit={submitHandler} className="flex flex-col gap-3">
            <Textarea
                placeholder="Write your answer..."
                value={body}
                onChange={(e) => setBody(e.target.value)}
                required
            />
            <Button type="submit" className="w-fit">Post Answer</Button>
        </form>
    )
}

export default AnswerForm;
