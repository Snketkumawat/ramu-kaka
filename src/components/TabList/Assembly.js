import { Box, Button, Stack } from "@mui/material";
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
const Assembly = ({ data }) => {
  const { category, listData, img, services } = data;
  return (
    <>
      <Stack direction="row" spacing={2} mt={5}>
        {services?.map((item) => (
          <Button
            variant="contained"
            className="buttonLable"
            key={item?.id}
            sx={{
              textTransform: "uppercase",
            }}>
            {item?.name}
          </Button>
        ))}
      </Stack>
      <Box className="servceSection" 
      sx={{ 
        padding: { xs: "0" }, 
        marginTop:{xs:"0"},
        }}>
        <Card className="cardSection">
          <CardContent>
            {" "}
            {/*css applied in app.css */}
            <Typography variant="h5" className="titleAss" gutterBottom>
              {category}
            </Typography>
            <List sx={{ p: 0 }}>
              {listData?.map((label) => (
                // for ListItem css visit app.css
                <ListItem disableGutters key={label}>
                  <ListItemIcon sx={{ minWidth: 30 }}>
                    <CheckCircleIcon color="var(--colorGreen)" />
                  </ListItemIcon>
                  <ListItemText className="titleAssSub" primary={label} />
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
        <Box
          component="img"
          src={img}
          alt="Assembly work"
          sx={{
            width: "100%",
            maxWidth: 600,
            // borderRadius: 1600,
            objectFit: {xs:"cover", sm:"cover"},

          }}
        />
      </Box>
    </>
  );
};

export default Assembly;
