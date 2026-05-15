import { Schema, model } from "mongoose";
import { nanoid } from "nanoid";

const pollSchema = new Schema(
    {
        creatorId: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },
        slug: {
            type: String,
            unique: true,
            default: () => nanoid(10),
            index: true,
        }, 
        questions: [
            {
                text: {
                    type: String,
                    required: true,
                },
                isMandatory: {
                    type: Boolean,
                    default: true,
                },
                options: [
                    {
                        text: {
                            type: String,
                            required: true,
                        },
                        uid: {
                            type: String,
                            default: () => nanoid(6),
                        }, 
                        count: {
                            type: Number,
                            default: 0,
                        },
                    },
                ],
            },
        ],
        settings: {
            isAnonymous: {
                type: Boolean,
                default: true ,
            },
            requireAuth: {
                type: Boolean,
                default: false ,
            },
            expiresAt: {
                type: Date,
                required: true,
                index: true,
            }, 
            isPublished: {
                type: Boolean,
                default: false,
            },
        },
    },
    { timestamps: true },
);


pollSchema.index({ creatorId: 1, "settings.expiresAt": -1 });

export const Poll = model("Poll", pollSchema);
