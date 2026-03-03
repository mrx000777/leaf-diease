import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Card,
  CardContent,
  Grid,
  LinearProgress,
} from "@material-ui/core";
import { makeStyles } from "@material-ui/core/styles";
import { DropzoneArea } from "material-ui-dropzone";
import axios from "axios";

const useStyles = makeStyles(() => ({
  root: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #141e30, #243b55)",
    color: "white",
  },
  appbar: {
    background: "transparent",
    boxShadow: "none",
    padding: "10px 0",
  },
  title: {
    fontWeight: 600,
    letterSpacing: 1,
  },
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "85vh",
  },
  card: {
    backdropFilter: "blur(10px)",
    background: "rgba(255,255,255,0.08)",
    borderRadius: 20,
    padding: 30,
    width: 450,
    textAlign: "center",
    boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
  },
  resultBox: {
    marginTop: 25,
    padding: 20,
    borderRadius: 12,
    background: "rgba(255,255,255,0.12)",
  },
  progress: {
    marginTop: 10,
    height: 8,
    borderRadius: 5,
  },
  footer: {
    position: "absolute",
    bottom: 20,
    width: "100%",
    textAlign: "center",
    fontSize: 13,
    opacity: 0.6,
  },
}));

export const ImageUpload = () => {
  const classes = useStyles();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileUpload = async (files) => {
    if (!files || files.length === 0) return;

    const formData = new FormData();
    formData.append("file", files[0]);

    setLoading(true);
    setData(null);

    try {
      const response = await axios.post(
        process.env.REACT_APP_API_URL,
        formData
      );
      setData(response.data);
    } catch (error) {
      console.error("Error uploading file:", error);
    }

    setLoading(false);
  };

  const confidence =
    data && (parseFloat(data.confidence) * 100).toFixed(2);

  return (
    <div className={classes.root}>
      <AppBar position="static" className={classes.appbar}>
        <Toolbar style={{ justifyContent: "space-between" }}>
          <Typography variant="h6" className={classes.title}>
            Potato Leaf Disease Prediction
          </Typography>
          <Typography variant="body2">
            Manish Thakur
          </Typography>
        </Toolbar>
      </AppBar>

      <Container className={classes.container}>
        <Card className={classes.card}>
          <Typography variant="h5" gutterBottom>
            Upload Leaf Image
          </Typography>

          <DropzoneArea
            acceptedFiles={["image/*"]}
            dropzoneText="Drag & Drop or Click to Upload"
            onChange={handleFileUpload}
          />

          {loading && <LinearProgress className={classes.progress} />}

          {data && (
            <div className={classes.resultBox}>
              <Typography variant="h6">
                Prediction: {data.class}
              </Typography>

              <Typography>
                Confidence: {confidence}%
              </Typography>

              <LinearProgress
                variant="determinate"
                value={confidence}
                className={classes.progress}
              />
            </div>
          )}
        </Card>
      </Container>

      <div className={classes.footer}>
        © 2026 Manish Thakur | Deep Learning Project
      </div>
    </div>
  );
};