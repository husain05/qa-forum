import { useState, useEffect } from "react";
import { NavLink, useNavigate, useParams } from "react-router-dom";
import { Badge } from "@/components/ui/badge"
import Loader from "@/components/common/Loader";
import AnswerCard from "@/components/answer/AnswerCard";
import AnswerForm from "@/components/answer/AnswerForm";
import { getQuestionbYSlug } from "@/services/questionApi";
import { getAllAnswerBySlug } from "@/services/answerApi";
import { Button } from "@/components/ui/button";


function QuestionDetails({ user }) {
    const navigate=useNavigate()
    const { slug } = useParams();
    const [question, setQuestion] = useState(null);
    const [answers, setAnswers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [questionRes, answersRes] = await Promise.all([
                getQuestionbYSlug(slug),
                getAllAnswerBySlug(slug),
            ]);
            setQuestion(questionRes.data.question);
            setAnswers(answersRes.data.answers);
            setError(null);
        }
        catch (error) {
            console.log(error);
            setError("Question not found");
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchData();
    }, [slug])

    const handleAnswerDeleted = (id) => {
        setAnswers((prev) => prev.filter((a) => a._id !== id));
    }

    if (loading) return <Loader />
    if (error) return <p className="text-center text-destructive mt-10">{error}</p>
    if (!question) return null

    return (
        <div className="max-w-3xl mx-auto p-6 flex flex-col gap-6">
            <div>
                <div className="flex gap-2 mb-2 flex-wrap">
                    {question.isPinned && <Badge>Pinned</Badge>}
                    {question.isClosed && <Badge variant="destructive">Closed</Badge>}
                    {question.tags?.map((tag) => <Badge key={tag} variant="secondary">{tag}</Badge>)}
                </div>
                <h1 className="text-2xl font-semibold">{question.title}</h1>
                <p className="text-muted-foreground mt-2 whitespace-pre-wrap">{question.body}</p>
                <p className="text-sm text-muted-foreground mt-2">Asked by {question.author?.username}</p>
            </div>

            <div className="flex flex-col gap-3">
                <h2 className="text-lg font-medium">{answers.length} Answers</h2>
                {answers.map((answer) => (
                    <AnswerCard
                        key={answer._id}
                        answer={answer}
                        user={user}
                        onDeleted={handleAnswerDeleted}
                    />
                ))}
            </div>

            {user && !question.isClosed && (
                <AnswerForm
                    questionId={question._id}
                    onPosted={(newAnswer) => setAnswers((prev) => [newAnswer, ...prev])}
                />
            )}

            {question.isClosed && (
                <p className="text-sm text-destructive">This question is closed for new answers.</p>
            )}

            {!user && (
                <p className="text-sm text-muted-foreground">Login to post an answer.</p>
            )}

           <NavLink to='/admin/dashboard'>
             <Button>Go Back</Button>
           </NavLink>

        </div>
    )
}

export default QuestionDetails;
