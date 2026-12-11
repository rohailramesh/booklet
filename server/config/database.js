const mongoose = require("mongoose");

async function connect() {
  try {
    // Mongoose 8.x: useNewUrlParser and useUnifiedTopology are no longer needed
    await mongoose.connect(process.env.DATABASE_URI);
  } catch (e) {
    console.log(e);
  }
}

module.exports = connect;
