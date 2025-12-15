// screen/login/LoginBox.jsx
import { Box, IconButton } from "@mui/material";
import MobileOtpLogin from "./MobileOtpLogin";
import CloseIcon from '@mui/icons-material/Close'
import ProfileForm from "../profile/ProfileForm";
// import { useCallback, useMemo } from "react";

const LoginBox = ({ open, mode = "login", onClose, onLoginSuccess }) => {
    if (!open) return null;
    // const comp = useMemo(() => {
    //     return < MobileOtpLogin
    //         onLoginSuccess={(user, token) => {
    //             onLoginSuccess?.(user, token);
    //             onClose?.();
    //         }}
    //     />
    // }, [mode])

    return (
        // This box act as outer ovelay
        <Box sx={{
            position: "absolute",
            top: "0px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100vh",
            backgroundColor: "rgba(71, 85, 105, 0.7)",
            backdropFilter: "blur(9px)",
            zIndex: 1100,
        }}
        // onClick={onClose} enable if needed 
        >
            {/* this box is holding forms and close icon */}
            <Box
                onClick={(e) => e.stopPropagation()}
            >
                <Box sx={{ position: "absolute", top: "25px", right: "45px", }}>
                    <IconButton onClick={onClose} >
                        <CloseIcon />
                    </IconButton>
                </Box>
                {mode === "login" && (
                    <MobileOtpLogin
                        onLoginSuccess={(user, token) => {
                            onLoginSuccess?.(user, token);
                            onClose?.();
                        }}
                    />
                )}

                {mode === "profile" && (
                    <ProfileForm
                        onDone={() => {
                            onClose();
                        }}
                    />
                )}

            </Box>
        </Box>
    )
}

export default LoginBox;