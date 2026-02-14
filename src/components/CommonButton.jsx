import { Button } from "@mui/material";
import ctaButton from "./ctaButton";

const CommonButton = ({ value, children, ...rest }) => {
    return (
        <Button sx={ctaButton} {...rest} >
            {value ?? children}
        </Button>
    );
};
export default CommonButton;