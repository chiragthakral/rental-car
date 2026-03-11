import mongoose from "mongoose";
const carSchema = new mongoose.Schema({
      name: String,
      model: String,
      rate: Number,
      service: String,
      quality: String,
      image: String
},
{
    timestamps:true
});

export default mongoose.model('Car',carSchema);
