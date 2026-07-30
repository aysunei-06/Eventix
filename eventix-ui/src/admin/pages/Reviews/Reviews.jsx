import { useEffect, useState } from "react";
import { Search, Eye, Trash2, Star } from "lucide-react";

import reviewService from "../../../services/reviewService";
import ReviewDetailModal from "../../components/ReviewDetailModal/ReviewDetailModal";

import styles from "./Reviews.module.css";

export default function Reviews() {
    const [reviews, setReviews] = useState([]);
    const [search, setSearch] = useState("");

    const [openModal, setOpenModal] = useState(false);
    const [selectedReview, setSelectedReview] = useState(null);

    useEffect(() => {
        loadReviews();
    }, []);

    const loadReviews = async () => {
        try {
            const data = await reviewService.getAll();
            setReviews(data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleView = async (id) => {
        try {
            const data = await reviewService.getById(id);

            setSelectedReview(data);
            setOpenModal(true);
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        try {
            if (!window.confirm("Are you sure you want to delete this review?"))
                return;

            await reviewService.delete(id);
            loadReviews();
        } catch (error) {
            console.error(error);
        }
    };

    const filteredReviews = reviews.filter((review) =>
        review.comment.toLowerCase().includes(search.toLowerCase()) ||
        review.userName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className={styles.reviews}>

            <div className={styles.header}>

                <div>
                    <h1>Reviews</h1>
                    <p>Manage customer reviews.</p>
                </div>

            </div>

            <div className={styles.toolbar}>

                <div className={styles.searchBox}>

                    <Search size={18} />

                    <input
                        type="text"
                        placeholder="Search reviews..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                </div>

            </div>

            <div className={styles.tableCard}>

                <table>

                    <thead>

                        <tr>
                            <th>User</th>
                            <th>Rating</th>
                            <th>Comment</th>
                            <th>Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {filteredReviews.length > 0 ? (

                            filteredReviews.map((review) => (

                                <tr key={review.id}>

                                    <td>{review.userName}</td>

                                    <td>

                                        <div className={styles.rating}>

                                            <Star
                                                size={16}
                                                fill="#facc15"
                                                color="#facc15"
                                            />

                                            {review.rating}/5

                                        </div>

                                    </td>

                                    <td className={styles.comment}>
                                        {review.comment}
                                    </td>

                                    <td>

                                        <div className={styles.actions}>

                                            <button
                                                className={styles.viewBtn}
                                                onClick={() => handleView(review.id)}
                                            >
                                                <Eye size={18} />
                                            </button>

                                            <button
                                                className={styles.deleteBtn}
                                                onClick={() => handleDelete(review.id)}
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>

                                <td
                                    colSpan="4"
                                    style={{
                                        textAlign: "center",
                                        padding: "40px"
                                    }}
                                >
                                    No reviews found.
                                </td>

                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

            <ReviewDetailModal
                open={openModal}
                review={selectedReview}
                onClose={() => setOpenModal(false)}
            />

        </div>
    );
}