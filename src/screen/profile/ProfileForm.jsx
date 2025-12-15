// src/screens/profile/ProfileForm.jsx
import { useState, useEffect, useMemo } from "react";
import { Box, TextField, Button } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { updateProfile } from "../../app/authSlice";

export default function ProfileForm({ open = false, onDone = () => { } }) {
    const rawUser = useSelector((s) => s.auth.user);
    const user = useMemo(() => rawUser || {}, [rawUser]);

    const dispatch = useDispatch();

    const [name, setName] = useState(user.name || "");
    const [address, setAddress] = useState(user.address || "");

    useEffect(() => {
        if (!rawUser) return;
        setName(user.name || "");
        setAddress(user.address || "");
    }, [user, rawUser]);

    const handleSave = () => {
        // Replace with real API call
        dispatch(updateProfile({ name, address }));
        onDone();
    };

    return (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: 360 }}>
            <TextField className="myControl" label="Full name" value={name} onChange={(e) => setName(e.target.value)} fullWidth />
            <TextField className="myControl" label="Address" value={address} onChange={(e) => setAddress(e.target.value)} multiline minRows={3} fullWidth />
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
                <Button className="cmnbtn" onClick={onDone}>Cancel</Button>
                <Button className="cmnbtn" variant="contained" onClick={handleSave}>Save</Button>
            </Box>
        </Box>
    );
}
