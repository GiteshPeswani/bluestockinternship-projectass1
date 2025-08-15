// backend/config/firebase.js
const admin = require("firebase-admin");
const serviceAccount = require("../firebase");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

module.exports = admin;
