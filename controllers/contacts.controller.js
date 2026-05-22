// database connection
const connectDB = require("../config/database");
const db = connectDB();

// *** contacts controller ***
// get all contacts
const findAllContacts = (req, res) => {
  const sql = "SELECT * FROM contacts";
  db.query(sql, (err, result) => {
    // handle error
    if (err) {
      return res.status(500).send("error: " + err.message);
    }
    res.send(result);
  });
};
// get one contact
const findOneContact = (req, res) => {
  const id = req.params.id;
  const sql = "SELECT * FROM contacts WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).send("error: " + err.message);
    }

    // check if contact exists
    if (result.length === 0) {
      return res.status(404).send("Contact not found");
    }

    res.send(result);
  });
};
// create contact
const createContact = (req, res) => {
  const { first_name, last_name, email, phone, address } = req.body;
  const sql =
    "INSERT INTO contacts (first_name, last_name, email, phone, address) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [first_name, last_name, email, phone, address],
    (err, result) => {
      if (err) {
        return res.status(500).send("error: " + err.message);
      }

      res.send({
        message: "Contact created successfully",
        contact: {
          id: result.insertId,
          first_name,
          last_name,
          email,
          phone,
          address,
        },
      });
    },
  );
};

// update contact
const updateContact = (req, res) => {
  const id = req.params.id;
  const { first_name, last_name, email, phone, address } = req.body;
  const sql =
    "UPDATE contacts SET first_name = ?, last_name = ?, email = ?, phone = ?, address = ? WHERE id = ?";

  db.query(
    sql,
    [first_name, last_name, email, phone, address, id],
    (err, result) => {
      if (err) {
        return res.status(500).send("error: " + err.message);
      }

      // check if contact exists
      if (result.affectedRows === 0) {
        return res.status(404).send("Contact not found");
      }

      res.send({
        message: "Contact updated successfully",
        contact: {
          id,
          first_name,
          last_name,
          email,
          phone,
          address,
        },
      });
    },
  );
};
// delete contact
const deleteContact = (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM contacts WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).send("error: " + err.message);
    }

    // check if contact exists
    if (result.affectedRows === 0) {
      return res.status(404).send("Contact not found");
    }

    res.send({
      message: "Contact deleted successfully",
    });
  });
};

module.exports = {
  findAllContacts,
  findOneContact,
  createContact,
  updateContact,
  deleteContact,
};
