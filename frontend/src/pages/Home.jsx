import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import QuestionCard from "@/components/question/QuestionCard";
import Loader from "@/components/common/Loader";
import { getAllQuestions, deleteQuestion } from "@/services/questionApi";

function Home({ user }) {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchQuestions = async () => {
        try {
            setLoading(true);
            const response = await getAllQuestions();
            setQuestions(response.data.allQuestions);
            setError(null);
        }
        catch (error) {
            console.log(error);
            setError("Could not load questions");
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchQuestions();
    }, [])

    const handleDelete = async (id) => {
        const prev = questions;
        setQuestions((q) => q.filter((item) => item._id !== id)); // optimistic

        try {
            await deleteQuestion(id);
            toast.success("Question deleted");
        }
        catch (error) {
            setQuestions(prev); // rollback
            toast.error(error?.response?.data?.message || "Could not delete question");
        }
    }

    if (loading) return <Loader />
    if (error) return <p className="text-center text-destructive mt-10">{error}</p>

    return (
        <div className="max-w-3xl mx-auto p-6 flex flex-col gap-4">
            <h1 className="text-2xl font-semibold">All Questions</h1>

            {questions.length === 0 && <p className="text-muted-foreground">No questions yet.</p>}

            {questions.map((question) => (
                <QuestionCard
                    key={question._id}
                    question={question}
                    user={user}
                    onDelete={handleDelete}
                />
            ))}
        </div>
    )
}

export default Home;
