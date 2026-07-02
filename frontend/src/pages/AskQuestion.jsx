import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import QuestionForm from "@/components/question/QuestionForm";
import { askQuestion } from "@/services/questionApi";

function AskQuestion() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: "",
        body: "",
        tags: "",
    })

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    }

    const submitHandler = async (event) => {
        event.preventDefault();

        try {
            const payload = {
                ...formData,
                tags: formData.tags.split(',').map((tag) => tag.trim()).filter(Boolean),
            }
            const response = await askQuestion(payload);
            toast.success(response.data.message);
            navigate(`/question/details/${response.data.Question.slug}`);
        }
        catch (error) {
            toast.error(error?.response?.data?.message || "Could not post question");
        }
    }

    return (
        <div className="max-w-lg mx-auto p-6">
            <h1 className="text-2xl font-semibold mb-6">Ask a Question</h1>
            <QuestionForm formData={formData} handleChange={handleChange} submitHandler={submitHandler} />
        </div>
    )
}

export default AskQuestion;
