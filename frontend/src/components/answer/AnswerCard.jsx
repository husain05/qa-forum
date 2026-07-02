import { useState } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import toast from "react-hot-toast";
import { upvoteAnswer, deleteAnswer } from "@/services/answerApi";
import { ROLES } from "@/utils/constants";

function AnswerCard({ answer, user, onUpvoted, onDeleted }) {
    const [votes, setVotes] = useState(answer.votes || []);
    const isOwner = user && answer.author?._id === user._id;
    const isAdmin = user && user.role === ROLES.ADMIN;
    const alreadyUpvoted = user && votes.includes(user._id);

    const handleUpvote = async () => {
        // optimistic update
        const prevVotes = votes;
        setVotes([...votes, user._id]);

        try {
            await upvoteAnswer(answer._id);
            onUpvoted && onUpvoted();
        }
        catch (error) {
            setVotes(prevVotes); // rollback
            toast.error(error?.response?.data?.message || "Could not upvote");
        }
    }

    const handleDelete = async () => {
        try {
            await deleteAnswer(answer._id);
            toast.success("Answer deleted");
            onDeleted && onDeleted(answer._id);
        }
        catch (error) {
            toast.error(error?.response?.data?.message || "Could not delete answer");
        }
    }

    return (
        <Card className="w-full">
            <CardContent className="pt-6">
                <p>{answer.body}</p>
            </CardContent>

            <CardFooter className="flex justify-between text-sm text-muted-foreground">
                <span>By {answer.author?.username || "Unknown"}</span>

                <div className="flex items-center gap-2">
                    <Button
                        variant={alreadyUpvoted ? "secondary" : "outline"}
                        size="sm"
                        disabled={!user || alreadyUpvoted}
                        onClick={handleUpvote}
                    >
                        ▲ {votes.length}
                    </Button>

                    {(isOwner || isAdmin) && (
                        <Button variant="destructive" size="sm" onClick={handleDelete}>
                            Delete
                        </Button>
                    )}
                </div>
            </CardFooter>
        </Card>
    )
}

export default AnswerCard;
