import {
    Dialog,
    DialogTitle,
    DialogContent,
    IconButton,
    Typography,
} from "@mui/material";

import { X, Star } from "lucide-react";

import styles from "./ReviewDetailModal.module.css";

export default function ReviewDetailModal({
    open,
    onClose,
    review,
}) {
    if (!review) return null;

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle className={styles.header}>

                <Typography variant="h6">
                    Review Details
                </Typography>

                <IconButton onClick={onClose}>
                    <X size={20} />
                </IconButton>

            </DialogTitle>

            <DialogContent>

                <div className={styles.info}>

                    <div>
                        <span>User</span>
                        <strong>{review.userName}</strong>
                    </div>

                    <div>
                        <span>Rating</span>

                        <div className={styles.rating}>
                            <Star
                                size={18}
                                fill="#facc15"
                                color="#facc15"
                            />
                            <strong>{review.rating}/5</strong>
                        </div>
                    </div>

                    <div className={styles.full}>
                        <span>Comment</span>

                        <p>{review.comment}</p>
                    </div>

                    <div>
                        <span>Created At</span>

                        <strong>
                            {new Date(review.createdAt).toLocaleString()}
                        </strong>
                    </div>

                </div>

            </DialogContent>

        </Dialog>
    );
}