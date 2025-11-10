import mongoose from "mongoose";

const connectToDatabase = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://devendranaga143_db_user:Devendra%40595@cluster1.z5hojkz.mongodb.net/guide-db"
    );
    console.log("connection is successful");
  } catch (error) {
    console.log(`error in connection ${error}`);
  }
};

export default connectToDatabase;
