import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button"

function NotFound() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[calc(100vh-64px)] gap-4">
            <h1 className="text-4xl font-bold">404</h1>
            <p className="text-muted-foreground">Page not found</p>
            <Link to="/">
                <Button>Go Home</Button>
            </Link>
        </div>
    )
}

export default NotFound;
