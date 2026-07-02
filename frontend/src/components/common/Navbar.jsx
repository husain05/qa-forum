import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button"
import toast from "react-hot-toast";
import { logout } from "@/services/authApi";
import { ROLES } from "@/utils/constants";

function Navbar({ user, setUser }) {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            const response = await logout();
            toast.success(response.data.message);
            setUser(null);
            navigate('/login');
        }
        catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || "Something went wrong");
        }
    }

    return (
        <nav className="flex justify-between items-center px-6 h-16 border-b">
            <Link to="/" className="font-semibold text-lg">QA Forum</Link>

            <div className="flex items-center gap-3">
                {user ? (
                    <>
                        <Link to="/ask/question">
                            <Button variant="outline">Ask Question</Button>
                        </Link>

                        {user.role === ROLES.ADMIN && (
                            <Link to="/admin/dashboard">
                                <Button variant="outline">Admin Dashboard</Button>
                            </Link>
                        )}

                        <span className="text-sm text-muted-foreground hidden sm:inline">Hi, {user.username}</span>
                        <Button onClick={handleLogout}>Logout</Button>
                    </>
                ) : (
                    <>
                        <Link to="/login">
                            <Button variant="outline">Login</Button>
                        </Link>
                        <Link to="/signup">
                            <Button>Signup</Button>
                        </Link>
                    </>
                )}
            </div>
        </nav>
    )
}

export default Navbar;
