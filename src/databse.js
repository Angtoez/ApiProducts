import mongoose from 'mongoose';

mongoose.connect("mongodb+srv://karol12307112005:karol12307112005@ksrgdb07.ujplgnt.mongodb.net/groceries_Karol?appName=KsrgDB07")
.then((cnn)=> console.log ("Connected to MongoDB"))
.catch((error)=> console.error("Error connecting to MongoDB", error));

export default mongoose;