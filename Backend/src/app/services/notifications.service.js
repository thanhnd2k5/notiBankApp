import { Notification } from '@/models'

export const createNotification = async (session, data, userId = null) => {
    const notificationData = {
        ...data,
        user_id: userId
    }
    
    // Parse notification content để extract thông tin giao dịch
    if (data.body) {
        const parsedInfo = parseNotificationContent(data.body)
        notificationData.transaction_amount = parsedInfo.amount
        notificationData.transaction_type = parsedInfo.type
        notificationData.balance = parsedInfo.balance
    }
    
    const notification = new Notification(notificationData)
    await notification.save({ session })
    return notification
}

export const getAllNotifications = async (query, userId = null) => {
    const { page = 1, per_page = 10, q } = query
    const querySearch = {
        ...(q ? {
            $or: [
                {title: {$regex: q, $options: 'i'}},
                {body: {$regex: q, $options: 'i'}},
            ]
        } : {}),
        ...(userId ? { user_id: userId } : {})
    }
    const notifications = await Notification.find(querySearch)
        .sort({created_at: -1})
        .skip((page - 1) * per_page)
        .limit(per_page)
    return notifications
}

export const getNotificationById = async (id, userId = null) => {
    const query = { _id: id }
    if (userId) {
        query.user_id = userId
    }
    const notification = await Notification.findOne(query)
    return notification
}

export const updateNotification = async (session, id, data, userId = null) => {
    const query = { _id: id }
    if (userId) {
        query.user_id = userId
    }
    
    // Parse notification content nếu có update body
    if (data.body) {
        const parsedInfo = parseNotificationContent(data.body)
        data.transaction_amount = parsedInfo.amount
        data.transaction_type = parsedInfo.type
        data.balance = parsedInfo.balance
    }
    
    const notification = await Notification.findOneAndUpdate(
        query,
        data,
        { new: true, session }
    )
    return notification
}

export const deleteNotification = async (session, id, userId = null) => {
    const query = { _id: id }
    if (userId) {
        query.user_id = userId
    }
    const notification = await Notification.findOneAndDelete(query, { session })
    return notification
}

// Helper function để parse notification content
function parseNotificationContent(text) {
    let amount = null
    let type = null
    let balance = null

    // Tìm số tiền giao dịch
    const amountMatch = text.match(/([+-]?[\d,]+)\s*VND/)
    if (amountMatch) {
        amount = parseFloat(amountMatch[1].replace(/,/g, ''))
        type = text.includes('+') ? 'credit' : 'debit'
    }

    // Tìm số dư với các pattern khác nhau
    const balancePatterns = [
        /SD:\s*([\d,]+)\s*VND/,
        /Số dư:\s*([\d,]+)\s*VND/,
        /Balance:\s*([\d,]+)\s*VND/
    ]

    for (const pattern of balancePatterns) {
        const balanceMatch = text.match(pattern)
        if (balanceMatch) {
            balance = parseFloat(balanceMatch[1].replace(/,/g, ''))
            break
        }
    }

    return { amount, type, balance }
}
