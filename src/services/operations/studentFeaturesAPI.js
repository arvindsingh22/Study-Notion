import { apiConnector } from "../apiConnector";
import { studentEndpoints } from "../apis";
import { toast } from "react-hot-toast";
import { resetCart } from "../../slices/cartSlice";

const { COURSE_ENROLL_FREE_API } = studentEndpoints;

// ── Free Enrollment — No Payment Required ────────────────────────
export async function enrollFreeCoruse(token, courses, userDetails, navigate, dispatch) {
    const toastId = toast.loading("Enrolling you in the course...");
    try {
        const res = await apiConnector(
            "POST",
            COURSE_ENROLL_FREE_API,
            { courses },
            { Authorisation: `Bearer ${token}` }
        );
        toast.dismiss(toastId);

        if (!res?.data?.success) {
            toast.error(res?.data?.message || "Enrollment failed. Please try again.");
            return;
        }

        toast.success("Enrolled Successfully! 🎉");
        dispatch(resetCart());
        navigate("/dashboard/enrolled-courses");

    } catch (error) {
        toast.dismiss(toastId);
        toast.error("Enrollment failed. Please try again.");
        console.log("enrollFreeCoruse -> error", error);
    }
}
