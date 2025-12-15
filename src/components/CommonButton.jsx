import { Button } from "@mui/material";

const CommonButton = ({ value, children, ...rest }) => {
    return (
        <Button className="cmnbtn" {...rest} >
            {value ?? children}
        </Button>
    );
};
export default CommonButton;