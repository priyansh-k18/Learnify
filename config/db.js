import mongoose from 'mongoose';

export const connectionToDb = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('database connected successfully');

    }catch{
        console.log('Failed to connect to database!');
        process.exit();
    }
}

