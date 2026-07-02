import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

function QuestionForm({ formData, handleChange, submitHandler }) {
    return (
        <form onSubmit={submitHandler}>
            <div className="flex flex-col gap-6">
                <div className="grid gap-2">
                    <Label htmlFor="title">Title</Label>
                    <Input
                        name="title"
                        id="title"
                        type="text"
                        placeholder="What's your question?"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="body">Body</Label>
                    <Textarea
                        name="body"
                        id="body"
                        placeholder="Describe your question in detail"
                        value={formData.body}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="grid gap-2">
                    <Label htmlFor="tags">Tags</Label>
                    <Input
                        name="tags"
                        id="tags"
                        type="text"
                        placeholder="comma, separated, tags"
                        value={formData.tags}
                        onChange={handleChange}
                        required
                    />
                </div>

                <Button type="submit" className="w-full">Submit Question</Button>
            </div>
        </form>
    )
}

export default QuestionForm;
