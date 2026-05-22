const express = require("express");
const app = express();
const path = require("path");
const dotenv = require("dotenv");

dotenv.config();

// middleware
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => res.send("My SQL API Project"));

const PORT = process.env.PORT || 3003;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));

// routes
const contactsRoutes = require("./routes/contacts.routes");
app.use("/api/contacts", contactsRoutes);
