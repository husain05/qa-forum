import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import Loader from "@/components/common/Loader";
import DashboardCard from "@/components/admin/DashboardCard";
import QuestionCard from "@/components/question/QuestionCard";
import { Button } from "@/components/ui/button"
import { getAdminDashboard } from "@/services/adminApi";
import { getAllQuestions, deleteQuestion, pinQuestion, closeQuestion } from "@/services/questionApi";

function AdminDashboard({ user }) {
    const [stats, setStats] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchAll = async () => {
        try {
            setLoading(true);
            const [statsRes, questionsRes] = await Promise.all([
                getAdminDashboard(),
                getAllQuestions(),
            ]);
            setStats(statsRes.data);
            setQuestions(questionsRes.data.allQuestions);
            setError(null);
        }
        catch (error) {
            console.log(error);
            setError("Could not load dashboard");
        }
        finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchAll();
    }, [])

    const handleDelete = async (id) => {
        const prev = questions;
        setQuestions((q) => q.filter((item) => item._id !== id));
        try {
            await deleteQuestion(id);
            toast.success("Question deleted");
        }
        catch (error) {
            setQuestions(prev);
            toast.error(error?.response?.data?.message || "Could not delete question");
        }
    }

    const handlePin = async (id) => {
        try {
            await pinQuestion(id);
            fetchAll();
        }
        catch (error) {
            toast.error(error?.response?.data?.message || "Could not pin question");
        }
    }

    const handleClose = async (id) => {
        try {
            await closeQuestion(id);
            fetchAll();
        }
        catch (error) {
            toast.error(error?.response?.data?.message || "Could not close question");
        }
    }

    if (loading) return <Loader />
    if (error) return <p className="text-center text-destructive mt-10">{error}</p>

    return (
        <div className="max-w-4xl mx-auto p-6 flex flex-col gap-6">
            <h1 className="text-2xl font-semibold">Admin Dashboard</h1>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <DashboardCard title="Total Users" value={stats.users} />
                <DashboardCard title="Total Questions" value={stats.questions} />
                <DashboardCard title="Total Answers" value={stats.answers} />
            </div>

            <div className="flex flex-col gap-3">
                <h2 className="text-lg font-medium">Manage Questions</h2>

                {questions.length === 0 && <p className="text-muted-foreground">No questions yet.</p>}

                {questions.map((question) => (
                    <div key={question._id} className="flex flex-col gap-2">
                        <QuestionCard question={question} user={user} onDelete={handleDelete} />
                        <div className="flex gap-2">
                            <Button size="sm" variant="outline" onClick={() => handlePin(question._id)}>
                                {question.isPinned ? "Unpin" : "Pin"}
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => handleClose(question._id)}>
                                {question.isClosed ? "Reopen" : "Close"}
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default AdminDashboard;
