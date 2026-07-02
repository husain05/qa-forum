import { Link } from "react-router-dom";
import { Card, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ROLES } from "@/utils/constants";

function QuestionCard({ question, user, onDelete }) {
    const isOwner = user && question.author?._id === user._id;
    const isAdmin = user && user.role === ROLES.ADMIN;

    return (
        <Card className="w-full">
            <CardHeader>
                <div className="flex items-center gap-2 flex-wrap">
                    {question.isPinned && <Badge>Pinned</Badge>}
                    {question.isClosed && <Badge variant="destructive">Closed</Badge>}
                    {question.tags?.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                </div>

                <CardTitle>
                    <Link to={`/question/details/${question.slug}`} className="hover:underline">
                        {question.title}
                    </Link>
                </CardTitle>

                <CardDescription className="line-clamp-2">{question.body}</CardDescription>
            </CardHeader>

            <CardFooter className="flex justify-between text-sm text-muted-foreground">
                <span>Asked by {question.author?.username || "Unknown"}</span>

                {(isOwner || isAdmin) && (
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => onDelete(question._id)}
                    >
                        Delete
                    </Button>
                )}
            </CardFooter>
        </Card>
    )
}

export default QuestionCard;
