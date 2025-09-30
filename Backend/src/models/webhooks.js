import createModel from './base'
import { ObjectId } from 'mongoose'

const Webhook = createModel(
    'Webhook',
    'webhooks',
    {
        user_id: {
            type: ObjectId,
            default: null,
        },
        url: {
            type: String,
            default: null,
        },
        is_active: {
            type: Boolean,
            default: true,
        },
    },
    {
        virtuals: {
            user: {
                ref: 'User',
                localField: 'user_id',
                foreignField: '_id',
            },
        },
    }
)

export default Webhook