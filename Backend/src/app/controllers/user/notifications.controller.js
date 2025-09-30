import { createNotification, getAllNotifications, getNotificationById, updateNotification, deleteNotification } from '@/app/services/notifications.service'
import { db } from '@/configs'

export const createNotificationController = async (req, res) => {
    console.log(req.body)
    await db.transaction(async function (session) {
        const data = req.body
        const userId = req.currentUser?._id
        const notification = await createNotification(session, data, userId)
        res.jsonify(notification)
    })
}

export const getNotificationsController = async (req, res) => {
    const userId = req.currentUser?._id
    const notifications = await getAllNotifications(req.query, userId)
    res.jsonify(notifications)
}

export const getNotificationByIdController = async (req, res) => {
    const { id } = req.params
    const userId = req.currentUser?._id
    const notification = await getNotificationById(id, userId)
    if (!notification) {
        return res.status(404).jsonify({ message: 'Notification not found' })
    }
    res.jsonify(notification)
}

export const updateNotificationController = async (req, res) => {
    await db.transaction(async function (session) {
        const { id } = req.params
        const data = req.body
        const userId = req.currentUser?._id
        const notification = await updateNotification(session, id, data, userId)
        if (!notification) {
            return res.status(404).jsonify({ message: 'Notification not found' })
        }
        res.jsonify(notification)
    })
}

export const deleteNotificationController = async (req, res) => {
    await db.transaction(async function (session) {
        const { id } = req.params
        const userId = req.currentUser?._id
        const notification = await deleteNotification(session, id, userId)
        if (!notification) {
            return res.status(404).jsonify({ message: 'Notification not found' })
        }
        res.jsonify({ message: 'Notification deleted successfully' })
    })
}