const mongoose = require("mongoose");
async function connectMongoDb(url) {
  try {
    await mongoose.connect(url);

    console.log("Db Connected");
  } catch (error) {
    console.error(`Error in Db connection ${error}`);
  }
}
module.exports = {
  connectMongoDb,
};
