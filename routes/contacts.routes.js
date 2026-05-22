const express = require("express");
const router = express.Router();
const contactsController = require("../controllers/contacts.controller");
// *** contacts routes ***

// get all contacts
router.get("/", contactsController.findAllContacts);
// get one contact
router.get("/:id", contactsController.findOneContact);
// create contact
router.post("/", contactsController.createContact);
// update contact
router.put("/:id", contactsController.updateContact);
// delete contact
router.delete("/:id", contactsController.deleteContact);

module.exports = router;
