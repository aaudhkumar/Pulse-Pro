import { Schema, model } from "mongoose";

const responseSchema = new Schema(
  {
    pollId: {
      type: Schema.Types.ObjectId,
      ref: "Poll",
      required: true,
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      index: true,
    }, 
    answers: [
      {
        questionId: {
          type: Schema.Types.ObjectId,
          
          required: true,
        },
        optionId: {
          type: String,
          required: true,
        },
      },
    ],
    ipHash: {
      type: String,
      index: true,
    }, 
  },
  { timestamps: true },
);



responseSchema.index(
  { pollId: 1, userId: 1 },
  {
    unique: true,
    partialFilterExpression: { userId: { $exists: true, $ne: null } },
  },
);


responseSchema.index(
  { pollId: 1, ipHash: 1 },
  {
    unique: true,
    partialFilterExpression: { ipHash: { $exists: true, $ne: null } },
  },
);

export const Response = model("Response", responseSchema);


