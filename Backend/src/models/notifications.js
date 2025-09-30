import createModel from './base'

const Notification = createModel(
    'Notification',
    'notifications',
    {
        user_id: {
            type: String,
            default: null,
        },
        package_name: {
            type: String,
            default: null,
        },
        title: {
            type: String,
            default: null,
        },
        body: {
            type: String,
            default: null,
        },
        bank_name: {
            type: String,
            default: null,
        },
        transaction_amount: {
            type: Number,
            default: null,
        },
        transaction_type: {
            type: String,
            default: null,
        },
        balance: {
            type: Number,
            default: null,
        },
        raw_data: {
            type: Object,
            default: null,
        }
    },
)

export default Notification